"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

const SuccessModal = () => {
  const [isOpen, setIsOpen] = useState(true);
   const router = useRouter();

    const handleRedirectDashboard = () => {
        router.push('/dashboard');
    };
  return (
    isOpen && (
      <div className="fixed inset-0 flex items-center justify-center"   style={{ backgroundImage: 'url(/PreLogin.png)', backgroundRepeat: 'no-repeat', backgroundSize:'cover' }}>
        <div className="bg-white rounded-lg shadow-lg p-6 w-80">
          <div className="flex justify-between items-center border-b pb-2">
            <h2 className="text-lg font-semibold text-[#0F1F3C]">Successful</h2>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          {/* Icon & Message */}
          <div className="text-center py-6">
            <FaCheckCircle className="text-blue-500 text-5xl mx-auto" />
            <p className="text-gray-600 mt-4">You have completed your profile setup successfully.</p>
          </div>

          {/* Button */}
          <button
            onClick={handleRedirectDashboard}
            className="w-full bg-[#0B1F38] text-white py-2 rounded-lg font-semibold hover:bg-[#092036] transition"
          >
            Continue
          </button>
        </div>
      </div>
    )
  );
};

export default SuccessModal;
