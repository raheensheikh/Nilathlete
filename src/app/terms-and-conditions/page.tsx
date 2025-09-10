"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";

const TermsAndConditions = () => {
  const [termsLoading, setTermsLoading] = useState(false);
  const [termsContent, setTermsContent] = useState(""); // URL
  const [termsMessage, setTermsMessage] = useState(""); // Message text
  const router = useRouter();

  const handleBack = () => {
    router.push("/dashboard");
  };

  // Fetch on mount
  useEffect(() => {
    fetchTerms();
    // eslint-disable-next-line
  }, []);

  const fetchTerms = async () => {
    setTermsLoading(true);
    try {
      const { response, error } = await apiHelper(
        "GET",
        "content/list?type=terms-and-conditions"
      );
      // Save the message to state
      setTermsMessage(response?.data?.message || "");
      // Get the URL from the correct path
      const url =
        response?.data?.response?.data?.description ||
        response?.data?.data?.description ||
        "";
      setTermsContent(url);
      if (error) {
        toast.error(error || "Could not load Terms and Conditions.");
      }
    } catch {
      setTermsContent("");
      setTermsMessage("");
    } finally {
      setTermsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-cover bg-White text-white relative">
      <div className="bg-gray-200 rounded-lg w-full max-w-7xl min-h-[500px] shadow-lg p-6 relative">
        <div className="relative flex items-center justify-center">
          <button onClick={handleBack} className="absolute left-0">
            <MdOutlineKeyboardBackspace color="black" fontSize={"20px"} />
          </button>
          <h2 className="text-2xl font-bold font-Jost text-black mb-4">
            Terms & Conditions
          </h2>
        </div>

        <div className="min-h-[500px] overflow-y-auto font-Jost text-black space-y-4">
          {/* Show API message */}
          {termsMessage && (
            <p className="text-base text-black mb-2">
              {termsMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
