"use client";
import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { Switch } from "@mui/material";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";
import { useRouter } from "next/navigation";

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NotificationModal: React.FC<NotificationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const router = useRouter();
  const [toggleLoading, setToggleLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [notifications, setNotifications] = useState<any[]>([]); 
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
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    loadNotifications()
  ); 

  React.useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  const fetchNotifications = async () => {
    setLoading(true);
    setLoadError("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("You are not authorized. Please login again.");
        router.push("/auth/login");
        return;
      }
      const { response, error } = await apiHelper("GET", "notifications/list", {
        Authorization: `Bearer ${token}`,
      });
      if (
        response &&
        response.data &&
        response.data.status === true &&
        Array.isArray(response.data.response?.data)
      ) {
        setNotifications(response.data.response.data);

        if (response.data.response.enabled !== undefined) {
          setNotificationsEnabled(!!response.data.response.enabled);
        } else if (response.data.response.notifications !== undefined) {
          setNotificationsEnabled(!!response.data.response.notifications);
        }
      } else {
        setNotifications([]); // always array
        setLoadError(
          response?.data?.message || error || "No notifications found."
        );
      }
    } catch (err) {
      setNotifications([]);
      setLoadError("Could not fetch notifications.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleNotifications = async () => {
    const next = !notificationsEnabled;
    setNotificationsEnabled(next);
    saveNotifications(next);

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You are not authorized. Please login again.");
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
        toast.success(
          next ? "Notifications enabled!" : "Notifications disabled!"
        );
      } else {
        toast.error(
          response?.data?.message || "Failed to update notifications."
        );
      }
    } catch (err) {
      console.error("Toggle notification error:", err);
      toast.error("An unexpected error occurred.");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-md z-50"
      aria-modal="true"
      role="dialog"
      tabIndex={-1}
    >
      <div className="absolute top-16 right-4 lg:right-[300px] bg-white lg:w-[450px] rounded-lg shadow-xl p-4 border outline-none">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-3 -right-3 p-1 bg-white rounded-full shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5600]"
        >
          <IoClose size={20} className="text-gray-600" />
        </button>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900 font-Jost">
            Notifications
          </h2>
          <Switch
            checked={notificationsEnabled}
            onChange={handleToggleNotifications}
            color="warning"
            disabled={toggleLoading}
          />
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {loading ? (
            <div className="text-center font-Jost py-6">Loading...</div>
          ) : loadError ? (
            <div className="text-center text-red-500 font-Jost py-6">
              {loadError}
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center font-Jost py-6 text-gray-500">
              No notifications found.
            </div>
          ) : (
            notifications.map((notif, idx) => (
              <div
                key={idx}
                className="p-3 shadow-md bg-gray-100 hover:bg-gray-200 transition rounded-xl"
              >
                <div className="flex justify-between items-center">
                  <p className="font-semibold font-Jost text-gray-900">
                    {notif.title || "Notification"}
                  </p>
                  <span className="text-xs text-black font-Jost font-medium whitespace-nowrap ml-2">
                    {notif.created_at
                      ? new Date(notif.created_at).toLocaleString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                      : ""}
                  </span>
                </div>
                <p className="text-sm text-[#6D6D6D] font-Jost">
                  {notif.message || notif.body || ""}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;
