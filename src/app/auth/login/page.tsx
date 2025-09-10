"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";

import { apiHelper } from "@/services";
import Button from "@/components/GlobalBtn";
import CustomTextField from "@/components/CustomTextField";
import { images } from "../../../../public/images";
import { requestFirebaseNotificationPermission } from "../../../../public/notificationService";
import { useSelector } from "react-redux";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [deviceToken, setDeviceToken] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { fcmToken, isLogin, token } = useSelector((state: any) => state.user);

  useEffect(() => {
    if (isLogin && token) {
      router.replace("/dashboard");
    }
  }, []);

  useEffect(() => {
    requestFirebaseNotificationPermission();
  }, []);

  // const handleLogin = async () => {
  //   if (!email) {
  //     toast.warning("This field can’t be empty");
  //     return;
  //   }
  //   if (!/\S+@\S+\.\S+/.test(email)) {
  //     toast.error("Please enter a valid email address");
  //     return;
  //   }

  //   setLoading(true);
  //   try {
  //     const requestBody = {
  //       email,
  //       device_type: "web",
  //       device_token: fcmToken,
  //       role: "Business",
  //     };

  //     const { response, error } = await apiHelper(
  //       "POST",
  //       "auth/login",
  //       {},
  //       requestBody
  //     );
  //     const userId = response?.data?.response?.data?.user_id;
  //     if (response) {
  //       toast.success(response.data.message || "Verification code sent!");
  //       localStorage.setItem("user_id", userId);
  //       localStorage.setItem("userEmail", email);
  //       router.push("/auth/authcodepage");
  //     } else {
  //       toast.error(error || "Failed to initiate login. Please try again.");
  //       console.error("API error or missing user_id:", response, error);
  //     }
  //   } catch (err) {
  //     toast.error("A critical error occurred.");
  //     console.error("Login submission error:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleLogin = async () => {
    if (!email) {
      toast.warning("This field can’t be empty");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      // 🔑 Trigger notification request only on button click
      const fcmToken = await requestFirebaseNotificationPermission();
      if (!fcmToken) {
        toast.error("Notification permission denied.");
        return;
      }

      setLoading(true);
      const requestBody = {
        email,
        device_type: "web",
        device_token: fcmToken,
        role: "Business",
      };

      const { response, error } = await apiHelper(
        "POST",
        "auth/login",
        {},
        requestBody
      );

      const userId = response?.data?.response?.data?.user_id;
      if (response) {
        toast.success(response.data.message || "Verification code sent!");
        localStorage.setItem("user_id", userId);
        localStorage.setItem("userEmail", email);
        router.push("/auth/authcodepage");
      } else {
        toast.error(error || "Failed to initiate login. Please try again.");
        console.error("API error or missing user_id:", response, error);
      }
    } catch (err) {
      toast.error("A critical error occurred.");
      console.error("Login submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center text-white relative"
      style={{ backgroundImage: "url(/images/bg-nilac.jpg)" }}
    >
      <div className="text-center mb-5 justify-center">
        <Image
          src={images.logo}
          alt="nilac-logo"
          className="mb-5 w-[300px] md:w-[400px]"
        />
        <h1 className="text-3xl font-bold mt-8 font-Jost">
          Sign in With Email
        </h1>
      </div>

      <div className="w-full max-w-md mx-auto sm:px-0 px-4">
        <div className="relative flex justify-center">
          <CustomTextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<FaEnvelope className="text-orange-500 text-lg" />}
          />
        </div>
        <div className="flex justify-center">
          <Button
            text={loading ? "Signing In..." : "Sign in"}
            bgColor="bg-[#FF5600]"
            hoverColor="hover:bg-[#e04d00]"
            textColor="text-white"
            onClick={handleLogin}
            className="sm:w-full w-80"
            disabled={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
