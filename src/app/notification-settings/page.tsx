"use client";
import { useEffect, useState } from "react";
import { Switch } from "@mui/material";
import { FaPaypal, FaApple, FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Layout from "@/components/Layout";
import GlobalBtn from "@/components/GlobalBtn";
import SubscriptionTab from "@/components/SubscriptionTab";
import ConfirmationModal from "@/components/ConfirmationModal";
import AddAccountModal from "@/components/AddAccountModal";
import { IoTrashSharp } from "react-icons/io5";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";
import Modal from "@/components/Modal";

const SettingsPage = () => {
  const [selectedOption, setSelectedOption] = useState("Payment Account");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isAddAccModalOpen, setIsAddAccModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackHover, setFeedbackHover] = useState(0);
  const [termsContent, setTermsContent] = useState("");
  const [termsLoading, setTermsLoading] = useState(false);
  const [privacyContent, setPrivacyContent] = useState("");
  const [privacyLoading, setPrivacyLoading] = useState(false);
  const [deleteReason, setDeleteReason] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const [deleteLoading, setDeleteLoading] = useState(false);
  const [cardList, setCardList] = useState([]);
  const [cardsLoading, setCardsLoading] = useState(false);

  const [termsMessage, setTermsMessage] = useState("");
  const [privacyMessage, setPrivacyMessage] = useState("");
  const LS_KEY = "app_settings";

  const saveNotifications = (value: boolean) => {
    localStorage.setItem(LS_KEY, JSON.stringify({ notifications: value }));
  };

  const loadNotifications = () => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed.notifications === "boolean")
          return parsed.notifications;
      } catch {}
    }
    return true;
  };
  const [notifications, setNotifications] = useState(loadNotifications());
  const handleToggleNotifications = async () => {
    if (isLoggedOut) return;
    const next = !notifications;
    setNotifications(next);
    saveNotifications(next);

    const token = localStorage.getItem("token");
    // if (!token) {
    //   toast.error("You are not authorized. Please login again.");
    //   return;
    // }
    if (!token) {
      router.push("/auth/login");
      return;
    }
    try {
      const { response } = await apiHelper(
        "POST",
        "notifications/toggle",
        { Authorization: `Bearer ${token}` },
        { disabled: !next }
      );

      if (response?.data?.status === true) {
        if (next) {
          toast.success("Notifications enabled!");
        } else {
          toast.success("Notifications disabled!");
        }
      } else {
        if (!isLoggedOut) {
          toast.error(
            response?.data?.message || "Failed to update notifications."
          );
        }
      }
    } catch (err) {
      console.error("Toggle notification error:", err);
      toast.error("An unexpected error occurred.");
    }
  };

  const router = useRouter();
  const fetchCards = async () => {
    if (isLoggedOut) return;
    setCardsLoading(true);
    const token = localStorage.getItem("token");
    // if (!token) {
    //   toast.error("You are not authorized. Please login again.");
    //   router.push("/auth/login");
    //   return;
    // }
    if (!token) {
      router.push("/auth/login");
      return;
    }
    try {
      const { response, error } = await apiHelper("GET", "cards/list", {
        Authorization: `Bearer ${token}`,
      });
      if (response?.data?.status === 1) {
        setCardList(response.data.data);
      } else {
        if (!isLoggedOut) {
          toast.error(error || "Failed to fetch cards.");
        }
      }
    } catch (err) {
      toast.error("An unexpected error occurred while fetching cards.");
      console.error("Fetch cards error:", err);
    } finally {
      setCardsLoading(false);
    }
  };
  useEffect(() => {
    if (isLoggedOut) return;
    if (
      selectedOption === "Payment Account" &&
      cardList.length === 0 &&
      !cardsLoading
    ) {
      fetchCards();
    }
  }, [selectedOption, isLoggedOut]);

  const fetchTerms = async () => {
    if (isLoggedOut) return;
    setTermsLoading(true);
    try {
      const { response, error } = await apiHelper(
        "GET",
        "content/list?type=terms-and-conditions"
      );
      setTermsMessage(response?.data?.message || "");
      const url =
        response?.data?.response?.data?.description ||
        response?.data?.data?.description ||
        "";
      setTermsContent(url);
      if (error) {
        if (!isLoggedOut) {
          toast.error(error || "Could not load Terms and Conditions.");
        }
      }
    } catch {
      setTermsContent("");
      setTermsMessage("");
    } finally {
      setTermsLoading(false);
    }
  };

  const fetchPrivacy = async () => {
    if (isLoggedOut) return;
    setPrivacyLoading(true);
    try {
      const { response, error } = await apiHelper(
        "GET",
        "content/list?type=privacy-policy"
      );
      setPrivacyMessage(response?.data?.message || "");
      const url =
        response?.data?.response?.data?.description ||
        response?.data?.data?.description ||
        "";
      setPrivacyContent(url);
      if (error) {
        if (!isLoggedOut) {
          toast.error(error || "Could not load Privacy Policy.");
        }
      }
    } catch {
      setPrivacyContent("");
      setPrivacyMessage("");
    } finally {
      setPrivacyLoading(false);
    }
  };

  const handleSubmitFeedback = async () => {
    if (isLoggedOut) return;
    const token = localStorage.getItem("token");
    // if (!token) {
    //   toast.error("You are not authorized. Please login again.");
    //   router.push("/auth/login");
    //   return;
    // }
    if (!token) {
      router.push("/auth/login");
      return;
    }
    if (!feedbackMessage.trim() || !feedbackRating) {
      toast.error("Please provide a rating and your review.");
      return;
    }
    setFeedbackLoading(true);
    try {
      const { response, error } = await apiHelper(
        "POST",
        "profile/feedback",
        { Authorization: `Bearer ${token}` },
        { rating: feedbackRating, message: feedbackMessage }
      );
      if (response?.data?.status === true) {
        toast.success(
          response.data.message || "Feedback submitted successfully!"
        );
        setFeedbackRating(0);
        setFeedbackMessage("");
      } else {
        if (!isLoggedOut) {
          toast.error(error || "Failed to submit feedback.");
        }
      }
    } catch (err) {
      if (!isLoggedOut) {
        toast.error("An unexpected error occurred.");
      }
      console.error("Submit feedback error:", err);
    } finally {
      setFeedbackLoading(false);
    }
  };
  const deleteCard = async (cardId: string) => {
    if (isLoggedOut) return;
    const auth = localStorage.getItem("token");

    try {
      const { response, error } = await apiHelper(
        "GET",
        `cards/delete/${cardId}`,
        { Authorization: `Bearer ${auth}` }
      );

      if (response?.data?.status === 1) {
        toast.success("Card deleted successfully");
        fetchCards();
      } else {
        toast.error(
          error || response?.data?.message || "Failed to delete card"
        );
      }
    } catch (err) {
      console.error("Delete card error:", err);
      if (!isLoggedOut) {
        toast.error("Unexpected error occurred");
      }
    }
  };

  const handleDeleteAccount = async () => {
    // if (isLoggedOut) return;
    const token = localStorage.getItem("token");
    if (!token) {
      // toast.error("You are not authorized. Please login again.");
      router.push("/auth/login");
      return;
    }
    if (!deleteReason.trim()) {
      toast.error("Please provide a reason for deleting your account.");
      return;
    }
    setDeleteLoading(true);
    try {
      const { response, error } = await apiHelper(
        "DELETE",
        "profile/delete",
        { Authorization: `Bearer ${token}` },
        { delete_reason: deleteReason }
      );

      if (response?.data?.status === true) {
        toast.dismiss();
        toast.success(response.data.message || "Account deleted successfully!");
        localStorage.clear();
        setIsLoggedOut(true);
        router.push("/auth/login");
      } else {
        toast.error(error || "Failed to delete account.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
      console.error("Delete profile error:", err);
    } finally {
      setDeleteLoading(false);
      setIsDeleteModalOpen(false);
      setDeleteReason("");
    }
  };

  const tabContent = {
    "Payment Account": (
      <div>
        <div className="flex md:flex-row flex-col justify-between items-center mb-4">
          <h2 className="text-2xl font-Jost text-black font-bold">
            Payment Accounts
          </h2>
          <GlobalBtn
            text="Add New Account"
            textColor="white"
            className="mt-0 bg-[#FF5600] hover:bg-[#FF5600] transition-colors text-lg "
            onClick={() => setIsAddAccModalOpen(true)}
          />
        </div>

        {cardsLoading ? (
          <p className="text-center font-Jost">Loading cards...</p>
        ) : cardList.length > 0 ? (
          <div className="space-y-3">
            {cardList.map((card) => (
              <div key={card.id} className="flex items-center gap-2 w-full">
                <div className="flex items-center justify-between p-2 bg-white rounded-full shadow-sm border w-full flex-grow">
                  <div className="flex items-center gap-3">
                    <span className="bg-orange-400 text-white p-2 rounded-full flex items-center justify-center w-8 h-8">
                      {card.brand === "Visa" ? (
                        <img src="/images/visa.svg" className="w-6 h-6" />
                      ) : card.brand === "MasterCard" ? (
                        <img src="/images/mastercard.svg" className="w-6 h-6" />
                      ) : (
                        <FaPaypal />
                      )}
                    </span>
                    <span className="font-medium text-black font-Jost">
                      **** **** **** {card.last4}
                    </span>
                  </div>
                  {card.is_default === 1 && (
                    <span className="text-green-600 font-Jost text-xs">
                      Default
                    </span>
                  )}
                </div>
                <button
                  className="bg-white text-orange-500 p-2 rounded-full flex items-center justify-center w-10 h-10 shadow-md hover:bg-orange-600 hover:text-white"
                  onClick={() => deleteCard(card.id)}
                >
                  <img src="/images/delete-icon.png" alt="delete" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center font-Jost text-gray-600">
            No saved cards found.
          </p>
        )}

        <div className="flex items-center justify-center mt-4">
          <GlobalBtn
            text="Pay Now"
            textColor="white"
            fullWidth
            onClick={() => setIsAddAccModalOpen(true)}
          />
        </div>
      </div>
    ),
    // Subscription: <SubscriptionTab />,
    Subscription: <SubscriptionTab cards={cardList} />,

    Feedback: (
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-Jost font-bold text-black text-center">
          Feedback
        </h2>
        <p className="text-lg font-Jost text-black text-center mt-1">
          Please rate and write a review
        </p>
        <div className="flex gap-2 mt-5 mb-6">
          {[...Array(5)].map((_, index) => {
            const starValue = index + 1;
            return (
              <FaStar
                key={index}
                className={`cursor-pointer transition ${
                  starValue <= (feedbackHover || feedbackRating)
                    ? "text-orange-500"
                    : "text-gray-400"
                }`}
                size={44}
                onMouseEnter={() => setFeedbackHover(starValue)}
                onMouseLeave={() => setFeedbackHover(0)}
                onClick={() => setFeedbackRating(starValue)}
              />
            );
          })}
        </div>
        <div className="w-full mt-4">
          <textarea
            className="w-full p-3 border font-Jost font-medium rounded-2xl bg-white text-sm text-black focus:outline-none focus:ring-2 focus:ring-[#FF5600]"
            placeholder="Share your own experience"
            value={feedbackMessage}
            onChange={(e) => setFeedbackMessage(e.target.value.slice(0, 275))}
            rows={8}
          />
          <div className="text-right text-sm text-gray-500 mt-1">
            {feedbackMessage.length} / 275
          </div>
        </div>

        <div className="mt-4 w-full">
          <GlobalBtn
            text={feedbackLoading ? "Submitting..." : "Submit"}
            fullWidth
            textColor="white"
            className="bg-[#FF5600]"
            onClick={handleSubmitFeedback}
            disabled={feedbackLoading}
          />
        </div>
      </div>
    ),
    "Terms and Conditions": (
      <div>
        <h2 className="font-bold text-2xl mb-4 text-center text-black font-Jost">
          Terms and Conditions
        </h2>
        {termsMessage && (
          <div className="mb-4 text-center text-green-700 font-Jost font-medium">
            {termsMessage}
          </div>
        )}
      </div>
    ),
    "Privacy Policy": (
      <div>
        <h2 className="font-bold text-2xl mb-4 text-black text-center font-Jost">
          Privacy Policy
        </h2>
        {privacyMessage && (
          <div className="mb-4 text-center text-green-700 font-Jost font-medium">
            {privacyMessage}
          </div>
        )}
      </div>
    ),
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-6 p-2 sm:p-4">
        <div className="w-full sm:w-2/3 lg:w-2/3 p-4 border rounded-xl shadow-md bg-gray-300 space-y-2">
          <h2 className="font-bold font-Jost text-black text-2xl mb-8">
            Settings
          </h2>
          <div className="bg-white flex items-center rounded-3xl justify-between mb-2 px-4 py-2">
            <span className="font-Jost text-black font-medium">
              Notifications
            </span>
            <Switch
              checked={notifications}
              onChange={handleToggleNotifications}
              color="warning"
            />
          </div>
          {[
            "Payment Account",
            "Subscription",
            "Feedback",
            "Terms and Conditions",
            "Privacy Policy",
          ].map((option) => (
            <button
              key={option}
              onClick={() => {
                setSelectedOption(option);
                if (isLoggedOut) return;
                if (
                  option === "Payment Account" &&
                  cardList.length === 0 &&
                  !cardsLoading
                )
                  fetchCards();
                if (
                  option === "Terms and Conditions" &&
                  !termsContent &&
                  !termsLoading
                )
                  fetchTerms();
                if (
                  option === "Privacy Policy" &&
                  !privacyContent &&
                  !privacyLoading
                )
                  fetchPrivacy();
              }}
              className={`block w-full font-Jost font-medium text-center px-4 py-4 my-1 rounded-3xl transition ${
                selectedOption === option
                  ? "bg-[#FF5600] text-white"
                  : "bg-gray-900 text-white"
              }`}
            >
              {option}
            </button>
          ))}
          <GlobalBtn
            text="Delete Account"
            textColor="white"
            fullWidth
            onClick={() => setIsDeleteModalOpen(true)}
            className="mt-0 bg-gray-900 hover:bg-[#FF5600] transition-colors"
          />
        </div>

        <AddAccountModal
          open={isAddAccModalOpen}
          onClose={() => setIsAddAccModalOpen(false)}
          onSuccess={() => {
            setIsAddAccModalOpen(false);
            setIsSuccessModalOpen(true);
            fetchCards();
          }}
        />

        {/* Final Success Modal */}
        <Modal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          title="Congratulations"
          message="Your Payment has been processed successfully."
          buttonText="Continue to Dashboard"
          icon={
            <img
              src="/images/checkIcon.png" // Path ko apen project ke hisab se set karein
              alt="check-icon"
              className="text-white text-6xl"
            />
          }
          headerBgColor="bg-[#0B192C]"
          textColor="text-gray-800"
          buttonBgColor="bg-orange-500"
          buttonHoverColor="hover:bg-orange-600"
          onClick={() => {
            router.replace("/dashboard");
          }}
        />

        <ConfirmationModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          title="Delete Account"
          message="Are you sure you want to delete your account?"
          onPrimaryClick={handleDeleteAccount}
          onSecondaryClick={() => setIsDeleteModalOpen(false)}
          icon={<IoTrashSharp size={60} className="text-white" />}
          deleteReason={deleteReason}
          setDeleteReason={setDeleteReason}
          showDeleteReason={true}
          loading={deleteLoading}
        />

        <div className="w-full sm:w-2/3 lg:w-2/3 p-4 border rounded-xl shadow-lg bg-gray-300">
          {tabContent[selectedOption]}
        </div>
      </div>
    </Layout>
  );
};

export default SettingsPage;
