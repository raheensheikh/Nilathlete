"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import OTPInput from "react-otp-input";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { images } from "../../../../public/images";
import { apiHelper } from "@/services";
import Button from "@/components/GlobalBtn";
import CountdownTimer from "@/components/CircularProgress";
import { setLogin } from "@/redux/slices/userSlice";
import { useSelector } from "react-redux";

const TIMER_SECONDS = 60;

const AuthCodePage = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendEnabled, setResendEnabled] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const router = useRouter();
  const dispatch = useDispatch();
  const { isLogin, token } = useSelector((state: any) => state.user);

  useEffect(() => {
    if (isLogin && token) {
      router.replace("/dashboard");
    }
  }, []);

  const user_id =
    typeof window !== "undefined" ? localStorage.getItem("user_id") : "";

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP ⚠️");
      return;
    }
    if (!user_id) {
      toast.error("Session expired. Please login again.");
      router.push("/auth/login");
      return;
    }

    setLoading(true);

    let userData = null;
    let verificationSuccess = false;

    try {
      const requestBody = { user_id, otp };
      const { response, error } = await apiHelper(
        "POST",
        "auth/verification",
        {},
        requestBody
      );

      if (response && response.data.status === true) {
        toast.success(response.data.message || "OTP Verified!");

        const token = response.data.response.data.token;
        userData = response.data.response.data.user;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));

        // if (
        //   userData?.is_profile_complete === 1 &&
        //   userData?.trial === 0 &&
        //   userData?.is_subscribed === 0
        // ) {
        //   router.push("/subscription-page");
        // } else if (userData?.is_profile_complete === 1) {
        //   dispatch(setLogin({ user: userData, token }));
        //   router.replace("/dashboard");
        // } else {
        //   router.push("/create-profile");
        // }
        if (
          userData?.is_profile_complete === 1 &&
          userData?.trial === 0 &&
          userData?.is_subscribed === 0
        ) {
          dispatch(setLogin({ user: userData, token }));
          router.push("/subscription-page");
        } else if (userData?.is_profile_complete === 1) {
          dispatch(setLogin({ user: userData, token }));
          router.replace("/dashboard");
        } else {
          dispatch(setLogin({ user: userData, token }));
          router.push("/create-profile");
        }
      } else {
        toast.error(
          response?.data?.message || error || "Invalid or expired OTP!"
        );
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error("OTP verification error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async (e) => {
    e.preventDefault();
    if (!user_id) {
      toast.error("Session expired. Please login again.");
      router.push("/auth/login");
      return;
    }
    setResending(true);
    try {
      const requestBody = { user_id };
      const { response, error } = await apiHelper(
        "POST",
        "auth/resend-otp",
        {},
        requestBody
      );
      if (response && response.data.status === true) {
        toast.success(response.data.message || "OTP resent successfully!");
        setOtp("");
        setTimerKey((k) => k + 1);
        setResendEnabled(false);
      } else {
        toast.error(
          response?.data?.message || error || "Failed to resend OTP."
        );
      }
    } catch (err) {
      toast.error("Something went wrong while resending OTP.");
      console.error("Resend OTP error:", err);
    } finally {
      setResending(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center text-white relative"
      style={{ backgroundImage: "url(/images/bg-nilac.jpg)" }}
    >
      <div className="text-center mb-5 justify-center">
        <div className="flex justify-center">
          <Image
            src={images.logo}
            alt="nilac-logo"
            className="mb-5 w-[300px] md:w-[400px]"
          />
        </div>
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-[23px] font-bold mt-8 font-Jost ">
            Verification
          </h1>
          <p className="text-[18px] mt-2 w-[19rem] text-center font-regular text-gray-300 font-Jost">
            We sent you a 6 digit verification code to verify your account.
          </p>
        </div>
      </div>
      <div className="flex justify-center gap-4 mb-6 mt-5 ">
        <OTPInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderInput={(props, index) => (
            <input
              {...props}
              inputMode="numeric"
              type="tel"
              className="otp-input"
              maxLength={1}
              autoFocus={index === 0}
            />
          )}
          containerStyle={{ gap: 10 }}
        />
      </div>
      <div className="flex flex-col items-center mb-6">
        <CountdownTimer
          key={timerKey}
          duration={TIMER_SECONDS}
          onComplete={() => setResendEnabled(true)}
        />
        <div className="mt-4">
          <p>
            Didn’t receive Code?{" "}
            <span
              className={`font-bold text-[#FF5600] ${
                !resendEnabled || resending
                  ? "opacity-50 pointer-events-none"
                  : "cursor-pointer underline"
              }`}
              onClick={resendEnabled && !resending ? handleResend : undefined}
              style={{
                textDecoration:
                  resendEnabled && !resending ? "underline" : "none",
              }}
              role="button"
              tabIndex={0}
            >
              {resending ? "Resending..." : "Resend Again"}
            </span>
          </p>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <Button
          text={loading ? "Verifying..." : "Verify"}
          onClick={handleVerifyOtp}
          className="w-48"
          bgColor="bg-[#FF5600]"
          hoverColor="hover:bg-[#e04d00]"
          textColor="text-white"
          disabled={loading}
        />
      </div>
    </div>
  );
};

export default AuthCodePage;
