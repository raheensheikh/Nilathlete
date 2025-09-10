"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaPhone, FaGoogle, FaApple } from "react-icons/fa";
import {
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  OAuthProvider,
  getAdditionalUserInfo,
} from "firebase/auth";
import { auth, provider as googleProvider } from "../../public/firebase";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setLogin } from "@/redux/slices/userSlice";
import { requestFirebaseNotificationPermission } from "../../public/notificationService";

type ProviderType = "google" | "apple";

function unwrapAuthResponse(raw: any) {
  const d = raw?.data ?? raw;
  const maybeWrapped = d?.response?.data;
  const token = maybeWrapped?.token ?? d?.token;
  const userData = maybeWrapped?.data ?? d?.data;
  return { token, userData, root: d };
}
async function signInWithAppleRobust() {
  const apple = new OAuthProvider("apple.com");
  apple.addScope("email");
  apple.addScope("name");
  apple.setCustomParameters({ locale: "en_US" });

  try {
    return await signInWithPopup(auth, apple);
  } catch (e: any) {
    if (
      e?.code === "auth/popup-blocked" ||
      e?.code === "auth/operation-not-supported-in-this-environment"
    ) {
      await signInWithRedirect(auth, apple);
      const rr = await getRedirectResult(auth);
      if (rr) return rr;
    }
    throw e;
  }
}

const PreLogin: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<"" | ProviderType>("");

  const handleEmailLogin = () => router.push("/auth/login");
  const handlePhoneLogin = () => router.push("/auth/login-with-phone");

  const handleSocialSignIn = async (providerType: ProviderType) => {
    if (loading) return;
    setLoading(providerType);

    try {
      const result =
        providerType === "google"
          ? await signInWithPopup(auth, googleProvider)
          : await signInWithAppleRobust();

      const user = result.user;
      const firebaseIdToken = await user.getIdToken(true);
      let googleAccessToken: string | null = null;
      let googleIdToken: string | null = null;
      let appleIdToken: string | null = null;
      let appleAccessToken: string | null = null;

      if (providerType === "google") {
        const cred = GoogleAuthProvider.credentialFromResult(result);
        googleAccessToken = cred?.accessToken ?? null;
        googleIdToken = cred?.idToken ?? null;
      } else {
        const cred = OAuthProvider.credentialFromResult(result);
        appleIdToken = cred?.idToken ?? null;
        appleAccessToken = cred?.accessToken ?? null;
      }
      let fcmToken: string | null = null;
      try {
        fcmToken = await requestFirebaseNotificationPermission();
      } catch (e) {
        console.warn("FCM token not available:", e);
      }
      const display = user.displayName?.trim() || "";
      const parts = display.split(/\s+/);
      const firstName = parts[0] || "";
      const lastName = parts.length > 1 ? parts.slice(1).join(" ") : "";
      const phoneNumber = user.phoneNumber || "";
      const addl = getAdditionalUserInfo(result);
      const providerIdForFind =
        providerType === "apple" ? "apple.com" : "google.com";
      const providerUid =
        ((addl?.profile as any)?.id as string | undefined) ||
        user.providerData.find((p) => p.providerId === providerIdForFind)
          ?.uid ||
        user.uid;
      const headers = { Authorization: `Bearer ${firebaseIdToken}` };
      const body = {
        email: user.email,
        first_name: firstName,
        last_name: lastName,
        phone_number: phoneNumber,
        country_code: "",
        iso_code: "",

        role: "Business",
        device_type: providerType === "apple" ? "ios" : "android",
        device_token: fcmToken,
        provider: providerType,
        user_social_type: providerType,
        user_social_token: providerUid,
        social_token: providerUid,
        google_access_token: googleAccessToken,
        google_id_token: googleIdToken,
        apple_id_token: appleIdToken,
        apple_access_token: appleAccessToken,
      };

      const { response, error } = await apiHelper(
        "POST",
        "auth/social-login",
        headers,
        body
      );

      if (response) {
        const {
          token: backendToken,
          userData,
          root,
        } = unwrapAuthResponse(response);

        if (!backendToken || !userData) {
          console.error("Unexpected backend shape:", root);
          toast.error("API Error: Unexpected backend response shape");
          setLoading("");
          return;
        }

        dispatch(setLogin({ user: userData, token: backendToken }));
        localStorage.setItem("authToken", backendToken);
        localStorage.setItem("firebaseIdToken", firebaseIdToken);
        localStorage.setItem("userEmail", user.email ?? "");
        localStorage.setItem("isLoggedIn", "true");

        toast.success(`Welcome ${user.displayName || "User"}!`);

        const isCompleted =
          userData?.is_profile_complete ??
          userData?.isCompleted ??
          userData?.isCompleted === true;

        router.push(isCompleted ? "/home" : "/create-profile");
        return;
      }

      const serverMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Unknown backend error";
      toast.error(`API Error: ${serverMsg}`);
      console.error("API error:", error?.response?.data || error);
    } catch (err: any) {
      const msg =
        providerType === "google"
          ? `Google Sign-In Failed: ${err?.code || err?.message || "unknown"}`
          : `Apple Sign-In Failed: ${err?.code || err?.message || "unknown"}`;
      toast.error(msg);
      console.error("Firebase Sign-In Error:", err);
    } finally {
      setLoading("");
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center bg-cover bg-center text-white"
      style={{
        backgroundImage: "url(/images/bg-nilac.jpg)",
        backdropFilter: "blur(4px)",
      }}
    >
      <div className="text-center mb-4">
        <Image
          src="/images/nilac-logo.png"
          alt="nilac-logo"
          className="mb-8"
          width={250}
          height={120}
        />
        <h1 className="text-2xl font-bold mt-5">Social Login</h1>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md px-4 sm:px-6">
        <button
          onClick={() => router.push("/auth/login")}
          className="bg-[#FF5600] text-white rounded-3xl py-3 flex items-center justify-center gap-2 shadow-lg w-full text-lg disabled:opacity-60"
          disabled={!!loading}
        >
          <FaEnvelope /> Sign in With Email
        </button>

        <button
          onClick={() => router.push("/auth/login-with-phone")}
          className="bg-[#DE4B00] text-white rounded-3xl py-3 flex items-center justify-center gap-2 shadow-lg w-full text-lg disabled:opacity-60"
          disabled={!!loading}
        >
          <FaPhone /> Sign in With Phone
        </button>

        <button
          onClick={() => handleSocialSignIn("google")}
          className="bg-[#EA4335] text-white rounded-3xl py-3 flex items-center justify-center gap-2 shadow-lg w-full text-lg disabled:opacity-60"
          disabled={loading === "google"}
        >
          <FaGoogle />
          {loading === "google" ? "Signing in..." : "Sign in With Google"}
        </button>

        <button
          onClick={() => handleSocialSignIn("apple")}
          className="bg-[#FFFFFF] text-black rounded-3xl py-3 flex items-center justify-center gap-2 shadow-lg w-full text-lg disabled:opacity-60"
          disabled={loading === "apple"}
        >
          <FaApple />
          {loading === "apple" ? "Signing in..." : "Sign in With Apple"}
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-4 pb-safe text-center w-full">
        <p>By Signing Up You Agree To Our</p>
        <p className="space-x-4 flex justify-center">
          <Link href="/terms-before-login" className="text-[#FF5600] underline">
            Terms & Conditions
          </Link>
          <Link href="">& </Link>
          <Link
            href="/privacy-before-login"
            className="text-[#FF5600] underline"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PreLogin;
