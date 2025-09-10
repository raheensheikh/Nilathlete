"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import io from "socket.io-client";
import Layout from "@/components/Layout";
import ChatOptionsMenu from "@/components/ChatOptionsMenu";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";

const SOCKET_URL = "https://server1.appsstaging.com:3022/";

const getCurrentUser = () => {
  if (typeof window !== "undefined") {
    const user_id = localStorage.getItem("user_id");
    return {
      id: user_id ? Number(user_id) : null,
      name: "You",
    };
  }
  return { id: null, name: "You" };
};

const EmergencyChat = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [selectedChatIndex, setSelectedChatIndex] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatList, setChatList] = useState([]);
  const [chatListLoading, setChatListLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const fileInputRef = useRef(null);
  const socketRef = useRef<any>(null);
  const bottomRef = useRef(null);

  const currentUser = getCurrentUser();

  //   For Testing Chat uncomment
  useEffect(() => {
    setSelectedChat({
      userId: 2,
    });
  }, []);

  //   1. --- SOCKET CONNECTION ---
  useEffect(() => {
    if (!currentUser.id) return;

    socketRef.current = io(SOCKET_URL, {
      transports: ["websocket"],
      secure: true,
      reconnection: true,
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("✅ Socket connected:", socket.id);
    });

    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [currentUser.id]);

  useEffect(() => {
    fetchChatList();
  }, []);

  const fetchChatList = async () => {
    const token = localStorage.getItem("token");
    setChatListLoading(true);
    try {
      const { response, error } = await apiHelper("GET", "chat/messages", {
        Authorization: `Bearer ${token}`,
      });
      if (response && response.data.status === true) {
        let chatsData = response.data.response.data;
        let arr =
          Array.isArray(chatsData) && chatsData.length > 0
            ? chatsData
            : Object.values(chatsData || {});
        arr = arr.map((chat) => {
          const isImage =
            chat?.last_message_type === "image" || // you can use this if type is available
            (chat?.last_message &&
              chat.last_message.startsWith("uploaded_attach/")); // fallback if only URL available

          return {
            ...chat,
            userId: extractReceiverId(chat, currentUser.id),
            userName: getChatUserName(chat, currentUser.id),
            userImage: chat.profile_image
              ? chat.profile_image.startsWith("http")
                ? chat.profile_image
                : `https://server1.appsstaging.com/3559/nilathlete/public/storage/${chat.profile_image}`
              : "/images/user-pfp.png",
            lastMessage: isImage ? "Image" : chat.last_message || "",
            lastMessageTime: chat.created_at
              ? new Date(chat.created_at).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "",
            unreadCount: chat.unread_count || 0,
          };
        });

        console.log("sdfsdf", arr);
        setChatList(arr);
      } else {
        toast.error(
          response?.data?.message || error || "Failed to fetch chat list."
        );
      }
    } catch (err) {
      toast.error("An error occurred while fetching chats.");
    } finally {
      setChatListLoading(false);
    }
  };
  function formatDateSeparator(date) {
    const msgDate = new Date(date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const isToday = msgDate.toDateString() === today.toDateString();
    const isYesterday = msgDate.toDateString() === yesterday.toDateString();

    if (isToday) return "Today";
    if (isYesterday) return "Yesterday";

    // fallback: dd/mm/yyyy
    return msgDate.toLocaleDateString("en-GB"); // UK format dd/mm/yyyy
  }

  function extractReceiverId(chat, myId) {
    if (chat.sender_id && String(chat.sender_id) !== String(myId))
      return chat.sender_id;
    if (chat.receiver_id && String(chat.receiver_id) !== String(myId))
      return chat.receiver_id;
    return chat.userId || chat.id;
  }

  function getChatUserName(chat, myId) {
    if (
      chat.sender_id &&
      String(chat.sender_id) !== String(myId) &&
      (chat.first_name || chat.last_name)
    ) {
      return (
        (chat.first_name ? chat.first_name + " " : "") +
        (chat.last_name ? chat.last_name : "")
      );
    }
    if (
      chat.receiver_id &&
      String(chat.receiver_id) !== String(myId) &&
      (chat.first_name || chat.last_name)
    ) {
      return (
        (chat.first_name ? chat.first_name + " " : "") +
        (chat.last_name ? chat.last_name : "")
      );
    }
    return "User";
  }

  useEffect(() => {
    if (!selectedChat || !socketRef.current) return;
    setMessages([]); // reset old messages

    socketRef.current.emit("get_messages", {
      sender_id: currentUser.id,
      receiver_id: selectedChat.userId,
    });

    const handleSocketMessage = (data: any) => {
      console.log("📥 Incoming socket data:", data);

      if (Array.isArray(data.data)) {
        const messagesArray = data.data.map((msg) =>
          mapSocketMessageToUI(msg, selectedChat)
        );
        console.log(messagesArray);

        // Distinguish between history vs single message by length
        if (messagesArray.length > 1) {
          // Case: Full history
          setMessages(messagesArray);
        } else if (messagesArray.length === 1) {
          // Case: New message
          const msg = messagesArray[0];
          console.log(msg);
          const isRelevant =
            (String(msg.sender_id) === String(currentUser.id) &&
              String(msg.receiver_id) === String(selectedChat.userId)) ||
            (String(msg.sender_id) === String(selectedChat.userId) &&
              String(msg.receiver_id) === String(currentUser.id));

          setMessages((prev) => [...prev, msg]);
        }
      }
    };
    socketRef.current.on("response", handleSocketMessage);

    return () => {
      socketRef.current.off("response", handleSocketMessage);
    };
  }, [selectedChat, currentUser.id]);

  function mapSocketMessageToUI(msg, chat) {
    const toFullImageUrl = (path) =>
      path?.startsWith("http")
        ? path
        : `https://server1.appsstaging.com/3559/nilathlete/public/storage/${path}`;

    const formattedTime = msg.created_at
      ? new Date(msg.created_at).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : timeNowHHMM();

    return {
      sender:
        String(msg.sender_id) === String(currentUser.id)
          ? currentUser.name
          : chat?.userName || "Other",
      text: msg.type === "image" ? "" : msg.message,
      time: formattedTime,
      type:
        String(msg.sender_id) === String(currentUser.id) ? "sent" : "received",
      images: msg.type === "image" ? [toFullImageUrl(msg.message)] : [],
      dateLabel: msg.days || formatDateSeparator(msg.created_at), // 👈 use backend "days"
    };
  }

  function timeNowHHMM() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // 4. --- SELECT CHAT ---
  const handleSelectChat = (chat, index) => {
    setSelectedChat(chat);
    setSelectedChatIndex(index);
    setIsChatOpen(true);
  };

  // 5. --- SEND MESSAGE (text) ---
  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !selectedChat || !socketRef.current) return;
    setSending(true);
    socketRef.current.emit("send_message", {
      sender_id: currentUser.id,
      receiver_id: selectedChat.userId,
      type: "text",
      message: inputMessage.trim(),
    });
    setInputMessage("");
    setSending(false);
  };

  // useEffect(()=>{
  //   socketRef.current.on('response', (data)=>{
  //     console.log(data)
  //   })
  // },[])

  // 6. --- SEND ATTACHMENT ---
  const handleAttachmentUpload = async (file) => {
    if (!file) return;
    if (!selectedChat?.userId) {
      toast.error("Please select a chat first.");
      return;
    }
    setUploading(true);
    try {
      const token = localStorage.getItem("token");
      const sender_id = currentUser.id;
      const receiver_id = selectedChat.userId;

      const formData = new FormData();
      formData.append("sender_id", sender_id);
      formData.append("receiver_id", receiver_id);
      formData.append("attachment", file);

      const { response, error } = await apiHelper(
        "POST",
        "chat/attachment",
        { Authorization: `Bearer ${token}` },
        formData
      );

      if (response && response.data.status === true) {
        toast.success(response.data.message || "Attachment uploaded!");
        socketRef.current.emit("send_message", {
          sender_id,
          receiver_id,
          type: "image",
          message: response.data.response.data.attachedUrl,
        });
      } else {
        toast.error(
          (response?.data?.message && Array.isArray(response.data.message)
            ? response.data.message.join(" ")
            : response?.data?.message) ||
            error ||
            "Attachment upload failed."
        );
      }
    } catch (err) {
      toast.error("An error occurred during attachment upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleImageClick = () => {
    if (uploading) return;
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // 8. --- SCROLL TO BOTTOM ---
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // --- MAIN UI ---
  return (
    <Layout>
      <div className="flex min-full-screen bg-gray-100">
        {/* Chat List Sidebar */}
        <aside
          className={`w-full sm:w-2/3 p-4 bg-gray-100 ${
            isChatOpen ? "hidden sm:block" : "block"
          }`}
        >
          <h2 className="text-xl font-Jost font-bold mb-4 text-black text-center sm:text-left">
            Chats
          </h2>
          {/* <div className="chat_list space-y-3">
            {chatListLoading ? (
              <p className="text-center text-gray-400">Loading chats...</p>
            ) : chatList.length === 0 ? (
              <p className="text-center text-gray-400">No chats found.</p>
            ) : (
              chatList.map((chat, index) => (
                <div
                  key={index}
                  className={`flex items-center p-3 bg-white rounded-lg cursor-pointer ${
                    selectedChatIndex === index
                      ? "bg-orange-100 border border-orange-400"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() => handleSelectChat(chat, index)}
                >
                  <Image
                    src={chat.userImage || "/images/user-pfp.png"}
                    alt="User"
                    width={40}
                    height={40}
                    className="chat_img rounded-full"
                  />
                  <div className="ml-3 flex-1">
                    <p className="font-semibold text-black font-Jost">
                      {chat.userName || "Unknown User"}
                    </p>
                    <p className="text-sm font-Jost text-black truncate">
                      {chat.lastMessage || "No messages yet."}
                    </p>
                  </div>
                  <div>
                    <span className="font-Jost text-black text-sm hidden sm:block">
                      {chat.lastMessageTime || ""}
                    </span>
                    {chat.unreadCount > 0 && (
                      <span className="font-Jost text-white text-sm text-center bg-[#0B192C] p-[6px] w-6 h-6 flex items-center justify-center rounded-full hidden sm:inline-flex">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div> */}
          {chatListLoading ? (
            <p className="text-center text-gray-400">Loading chats...</p>
          ) : chatList.length === 0 ? (
            <p className="text-center text-gray-400">No chats found.</p>
          ) : (
            <div className="chat_list space-y-3">
              {chatList.map((chat, index) => (
                <div
                  key={index}
                  className={`flex items-center p-3 bg-white rounded-lg cursor-pointer ${
                    selectedChatIndex === index
                      ? "bg-orange-100 border border-orange-400"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() => handleSelectChat(chat, index)}
                >
                  <Image
                    src={chat.userImage || "/images/user-pfp.png"}
                    alt="User"
                    width={40}
                    height={40}
                    className="chat_img rounded-full"
                  />
                  <div className="ml-3 flex-1">
                    <p className="font-semibold text-black font-Jost">
                      {chat.userName || "Unknown User"}
                    </p>
                    <p className="text-sm font-Jost text-black truncate">
                      {chat.lastMessage || "No messages yet."}
                    </p>
                  </div>
                  <div>
                    <span className="font-Jost text-black text-sm hidden sm:block">
                      {chat.lastMessageTime || ""}
                    </span>
                    {chat.unreadCount > 0 && (
                      <span className="font-Jost text-white text-sm text-center bg-[#0B192C] p-[6px] w-6 h-6 flex items-center justify-center rounded-full hidden sm:inline-flex">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Chat Section */}
        <section
          className={`w-full sm:w-2/3 p-4 bg-gray-100 flex flex-col ${
            !isChatOpen ? "hidden sm:flex" : "flex"
          }`}
        >
          {/* Chat header */}
          <div className="flex items-center justify-between pb-3 border-b">
            <div className="flex items-center">
              <button
                className="sm:hidden mr-3 font-Jost text-orange-500"
                onClick={() => setIsChatOpen(false)}
              >
                ← Back
              </button>
              {selectedChat?.userImage ? (
                <Image
                  src={selectedChat.userImage}
                  alt="User"
                  width={40}
                  height={40}
                  className="chat_img rounded-full"
                />
              ) : (
                <FontAwesomeIcon
                  icon={faUserCircle}
                  className="w-10 h-10 border-2 border-orange-500 rounded-full text-gray-400"
                />
              )}
              <div className="ml-3">
                <p className="font-semibold text-black font-Jost">
                  {selectedChat?.userName || "User"}
                </p>
                <p className="text-sm text-green-500 font-Jost">Active Now</p>
              </div>
            </div>
            <ChatOptionsMenu
              userId={selectedChat?.userId}
              onBlockToggle={(blocked) => setIsBlocked(blocked)}
            />
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-4 chatBox">
            {messages.length === 0 && (
              <p className="text-center font-Jost text-gray-400">
                No messages yet.
              </p>
            )}

            {messages.map((msg, index) => {
              const isSent = msg.type === "sent";
              const showDateSeparator =
                index === 0 || messages[index - 1].dateLabel !== msg.dateLabel;

              return (
                <div key={index}>
                  {showDateSeparator && (
                    <div className="flex items-center justify-center my-4">
                      <div className="border-t border-gray-400 flex-grow border-[2px]"></div>
                      <span className="px-3 text-gray-500 text-sm font-Jost font-medium">
                        {msg.dateLabel}
                      </span>
                      <div className="border-t border-gray-400 flex-grow border-[2px]"></div>
                    </div>
                  )}

                  {/* Message bubble */}
                  <div
                    className={`flex items-start mb-2 ${
                      isSent ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isSent && (
                      <Image
                        src={selectedChat?.userImage || "/images/user-pfp.png"}
                        alt="User"
                        width={32}
                        height={32}
                        className="rounded-full senderImg mr-2"
                      />
                    )}
                    <div className="flex flex-col">
                      <div
                        className={`p-3 rounded-[12px] max-w-[100%] shadow-[0_0px_6px_0px_#d0eaff] ${
                          isSent
                            ? "bg-[#0F1F3C] text-white"
                            : "bg-[#ffff] text-gray-800"
                        }`}
                      >
                        {msg.text && (
                          <p className="text-sm font-Jost">{msg.text}</p>
                        )}

                        {msg.images && (
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {msg.images.map((imgSrc, i) => (
                              <Image
                                key={i}
                                src={imgSrc}
                                alt="Attachment"
                                width={150}
                                height={120}
                                className="rounded-lg"
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-[#000] text-left mt-1 font-Jost">
                        {msg.time}
                      </p>
                    </div>

                    {isSent && (
                      <Image
                        src="/images/user-pfp.png"
                        alt="You"
                        width={32}
                        height={32}
                        className="rounded-full senderImg ml-2 !border-color-[#0B192C]"
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Always scroll to here */}
            <div ref={bottomRef} />
          </div>

          {/* Message input */}
          <div className="flex items-center bg-white p-3 rounded-2xl shadow-md border border-gray-300 mt-2">
            <input
              type="text"
              placeholder={
                isBlocked
                  ? "You can't send messages. User is blocked."
                  : "Enter Your Message"
              }
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !sending && !isBlocked)
                  handleSendMessage();
              }}
              className="flex-1 p-1 pl-4 rounded-full border-none text-black focus:outline-none"
              disabled={!selectedChat || sending || isBlocked}
            />

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleAttachmentUpload(e.target.files[0]);
                  e.target.value = "";
                }
              }}
            />

            <div className="flex items-center gap-2 ">
              <img
                src="/images/add-img-icon.png"
                alt="add-img-icon"
                className={`w-6 h-6 cursor-pointer ${
                  uploading || isBlocked ? "opacity-50 pointer-events-none" : ""
                }`}
                onClick={handleImageClick}
                title={isBlocked ? "Blocked" : "Attach Image"}
              />

              <button
                className="text-white rounded-full flex items-center gap-2 justify-center ml-1"
                onClick={handleSendMessage}
                disabled={
                  !inputMessage.trim() || !selectedChat || sending || isBlocked
                }
              >
                <img
                  src="/images/arrowsendmsg.png"
                  alt="send-msg-icon"
                  className="w-6 h-6"
                />
              </button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EmergencyChat;
