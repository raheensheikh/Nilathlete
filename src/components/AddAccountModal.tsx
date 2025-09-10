"use client";
import { IoClose } from "react-icons/io5";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import StripeCard from "./StripeCard";
const stripePromise = loadStripe(
  "pk_test_51Q2Xu4CHsLZSnNQo5FV27D4LKbnvWR083g9qnpFD1S8Gsm2rCoykfBTECVSuMaYkiAX8PzXWNLMkEh2U0XuH58bW00asSx3q5R"
);

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddAccountModal: React.FC<Props> = ({ open, onClose, onSuccess }) => {
  if (!open) return null;
  const handleSuccess = () => {
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-[28rem] rounded-lg shadow-lg border-2 border-[#FF5600]">
        <div className="bg-[#0B192C] text-white font-bold p-4 flex justify-between items-center rounded-t-lg">
          <span className="text-center w-full text-xl font-Jost">
            Add New Card
          </span>
          <IoClose className="cursor-pointer" onClick={onClose} size={20} />
        </div>

        <div className="px-4 mt-4">
          <Elements stripe={stripePromise}>
            <StripeCard
              onSubscriptionSuccess={handleSuccess}
              onClose={onClose}
            />
          </Elements>
        </div>

        <div className="mt-6 mb-4 px-4">
          <p className="text-xs text-gray-500 text-center font-Jost">
            Payments are securely processed by Stripe.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddAccountModal;
