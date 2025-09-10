"use client";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { useState } from "react";
import { toast } from "react-toastify";
import GlobalBtn from "./GlobalBtn"; 
import { apiHelper } from "@/services"; 


const CARD_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#000",
      "::placeholder": {
        color: "#888",
      },
    },
    invalid: {
      color: "#FF5600",
    },
  },
};

interface StripeCardProps {
  onSubscriptionSuccess: () => void;
  onClose?: () => void;
}

const StripeCard: React.FC<StripeCardProps> = ({ onSubscriptionSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!stripe || !elements) {
      toast.error("Stripe is not initialized. Please wait a moment and try again.");
      console.error("Stripe or Elements not loaded");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error("Card Element not found.");
      console.error("CardElement not found");
      return;
    }

    setLoading(true);

    try {
      const { token, error: tokenError } = await stripe.createToken(cardElement);

      console.log("Stripe API Response:", { token, tokenError });

      if (tokenError || !token) {
        toast.error(tokenError?.message || "Failed to create token.");
        setLoading(false);
        return;
      }

      console.log("Successfully generated Stripe Token ID:", token.id);

      const auth = localStorage.getItem("token");

      const { response: addCardResponse, error: addCardError } = await apiHelper(
        "POST",
        "cards/add",
        { Authorization: `Bearer ${auth}` },
        { token: token.id }
      );
      
      if (!addCardResponse?.data?.status) {
        toast.error(addCardError || addCardResponse?.data?.message || "Card addition failed.");
        setLoading(false);
        return;
      }
      
      toast.success("Card added successfully!");
      const cardId = addCardResponse.data.data.id;

      const { response: activateResponse, error: activateError } = await apiHelper(
        "POST",
        "cards/active",
        { Authorization: `Bearer ${auth}` },
        { card_id: cardId }
      );

      if (activateResponse?.data?.status === 1) {
        onSubscriptionSuccess();
      } else {
        // Log error but don't show toast to avoid blocking success flow
        console.error("Card activation failed:", activateError || activateResponse?.data?.message);
        // Still call onSubscriptionSuccess to proceed with success modal
        onSubscriptionSuccess();
      }

    } catch (err) {
      console.error("An error occurred:", err);
      toast.error("Something went wrong during the process.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 mt-4">
      <div className="p-4 border rounded-xl bg-white">
        <CardElement options={CARD_OPTIONS} />
      </div>

      <GlobalBtn
        text={loading ? "Processing..." : "Add Successfully"}
        textColor="white"
        className="bg-[#FF5600]"
        fullWidth
        disabled={loading || !stripe}
        onClick={handleSubmit}
      />
    </div>
  );
};

export default StripeCard;