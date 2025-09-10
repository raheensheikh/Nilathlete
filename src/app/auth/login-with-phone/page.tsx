"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../../../public/firebase";
import Button from "@/components/GlobalBtn";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: any;
  }
}

const PhoneLoginPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [phone, setPhone] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  // Setup invisible reCAPTCHA (only once per load)
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, "sign-in-button", {
        size: "invisible",
        callback: () => {},
      });
    }
  };

  const handleSubmit = async () => {
    if (!phone || phone.length < 10) {
      toast.error("Please enter a valid phone number.");
      return;
    }
    setLoading(true);
    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      // Format phone as +xxxxxxxxx
      const formattedPhone = phone.startsWith("+") ? phone : "+" + phone;
      const confirmation = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        appVerifier
      );
      // Save confirmationResult for verification page
      window.confirmationResult = confirmation;
      toast.success("Verification code sent!");
      router.push(
        `/auth/authcodepage?phone=${encodeURIComponent(formattedPhone)}`
      );
    } catch (error: any) {
      const message =
        error?.code === "auth/too-many-requests"
          ? "Too many attempts. Please try again later."
          : error?.message || "Could not send verification code. Please try again.";
      toast.error(message);
      console.error("Phone sign-in error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center relative"
      style={{ backgroundImage: "url(/images/bg-nilac.jpg)" }}
    >
      <div className="text-center mb-5 justify-center">
        <Image
          src="/images/nilac-logo.png"
          alt="nilac Logo"
          className="mb-5"
          width={250}
          height={120}
        />
        <h1 className="text-2xl text-white font-bold mt-8 font-Jost">
          Sign in With Phone
        </h1>
      </div>
      <div className="w-full max-w-md mx-auto sm:px-0 px-4 justify-center">
        <div className="flex justify-center">
          <div
            className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 ${
              isFocused ? "border-orange-500" : "border-gray-400"
            } border-2 bg-transparent sm:w-full w-80`}
          >
            <PhoneInput
              country={"us"}
              value={phone}
              onChange={setPhone}
              inputClass="phone-input"
              inputStyle={{
                backgroundColor: "transparent",
                color: "white",
                fontSize: "18px",
                border: "none",
                outline: "none",
                width: "100%",
              }}
              buttonStyle={{
                backgroundColor: "transparent",
                border: "none",
                paddingRight: "10px",
              }}
              dropdownStyle={{
                color: "#000",
              }}
              containerStyle={{
                width: "100%",
                display: "flex",
                alignItems: "center",
              }}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </div>
        </div>
        <div className="justify-center flex mt-4">
          {/* Invisible recaptcha container */}
          <div id="sign-in-button" style={{ display: "none" }} />
          <Button
            text={loading ? "Sending..." : "Sign in"}
            bgColor="bg-[#FF5600]"
            hoverColor="hover:bg-[#e04d00]"
            textColor="text-white"
            onClick={handleSubmit}
            className="sm:w-full w-80"
            disabled={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default PhoneLoginPage;
