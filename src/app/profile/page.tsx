"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import GlobalBtn from "@/components/GlobalBtn";
import Layout from "@/components/Layout";
import { useRouter } from "next/navigation";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";

const MyProfile = () => {
  const router = useRouter();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You are not logged in. Redirecting...");
      router.push("/auth/login");
      return;
    }
    fetchUserProfileFromAPI(token);
  }, [router]);

  // Fetch profile via POST API (even for view)
  const fetchUserProfileFromAPI = async (token: string) => {
    setLoading(true);
    try {
      // You can pass empty FormData if only token is needed, or the minimum required fields
      const formData = new FormData();
      // If your API requires, you can pass a field like formData.append("action", "fetch");
      const { response, error } = await apiHelper(
        "POST",
        "profile/complete",
        { Authorization: `Bearer ${token}` },
        formData
      );

      if (response && response.data.status === true) {
        const userProfile = response.data.response.data;
        setUserData(userProfile);
        localStorage.setItem("userProfile", JSON.stringify(userProfile));
      } else {
        toast.error(
          response?.data?.message || error || "Failed to fetch profile."
        );
      }
    } catch (err: any) {
      toast.error("An error occurred while fetching your profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditPost = () => {
    router.push("/myprofile_edit");
  };

  // Defensive profile image logic
  const isValidImg =
    userData?.profile_image &&
    typeof userData.profile_image === "string" &&
    userData.profile_image.startsWith("http");
  const profileImage = isValidImg
    ? userData.profile_image
    : "/images/user-pfp.png";

  const fullName = `${userData?.first_name || ""} ${userData?.last_name || ""}`;
  const businessName = userData?.business_name || "Not available";
  const einNumber = userData?.ein_number || "Not available";
  const city = userData?.city || "Not available";
  const location = userData?.location || "Not available";
  const bio = userData?.company_bio || "No bio available";
  const description = userData?.description || "No description available";
  const categories =
    userData?.industries?.map((industry: any) => industry.name).join(", ") ||
    userData?.categories ||
    "Not available";

  return (
    <Layout>
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-200 p-4">
        <div className="flex justify-between items-center w-full max-w-6xl px-6 py-4">
          <h1 className="text-2xl font-Jost text-black font-bold">
            My Profile
          </h1>
          <GlobalBtn
            text="Edit Details"
            onClick={handleEditPost}
            disabled={!userData}
          />
        </div>

        {loading ? (
          <div className="text-center">Loading...</div>
        ) : !userData ? (
          <div className="text-center text-red-500">
            Could not load user profile.
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl border overflow-hidden relative">
            {/* Banner and Profile Image */}
            <div className="relative w-full">
              <Image
                src="/images/bg-myprofile.png"
                alt="Banner"
                width={1000}
                height={200}
                className="w-full h-[180px] object-cover"
              />
              <div className="absolute left-6 bottom-[-40px] flex items-center">
                <div className="w-[150px] h-[150px] rounded-full border-4 border-white shadow-lg overflow-hidden flex items-center justify-center bg-gray-100">
                  {isValidImg ? (
                    <Image
                      src={profileImage}
                      alt="Profile Picture"
                      width={150}
                      height={150}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <FontAwesomeIcon
                      icon={faUserCircle}
                      className="text-gray-400 w-full h-full"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="p-6 pt-14 bg-gray-200">
              <div className="grid sm:grid-cols-4 gap-6 border-b pb-4 space-x-5">
                <div className="col-span-2 gap-5">
                  <h2 className="text-xl font-Jost text-black font-semibold ml-4">
                    {fullName}
                  </h2>
                  <div className="grid grid-cols-1 gap-5 mt-5">
                    <div className="flex justify-between">
                      <p className="text-sm text-black font-semibold font-Jost">
                        Business Name
                      </p>
                      <p className="font-Jost text-black">{businessName}</p>
                    </div>
                    <hr style={{ borderColor: "#b2b0b0" }} />
                    <div className="flex justify-between">
                      <p className="text-sm font-semibold text-black font-Jost">
                        EIN Number
                      </p>
                      <p className="font-Jost text-black">{einNumber}</p>
                    </div>
                    <hr style={{ borderColor: "#b2b0b0" }} />
                    <div className="flex justify-between">
                      <p className="text-sm font-semibold font-Jost text-black">
                        Categories
                      </p>
                      <p className="font-Jost text-black">{categories}</p>
                    </div>
                    <hr style={{ borderColor: "#b2b0b0" }} />
                    <div className="flex justify-between">
                      <p className="text-sm font-semibold text-black font-Jost">
                        City
                      </p>
                      <p className="font-Jost text-black">{city}</p>
                    </div>
                    <hr style={{ borderColor: "#b2b0b0" }} />
                    <div className="flex justify-between md:flex-row flex-col ">
                      <p className="text-sm font-semibold font-Jost text-black">
                        Location
                      </p>
                      <p className="font-Jost text-black">{location}</p>
                    </div>
                  </div>
                </div>
                <div className="col-span-1 sm:col-span-2 gap-5 bio-main">
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-black font-Jost">
                      Bio:
                    </h3>
                    <p className="font-Jost text-black text-sm mt-2">{bio}</p>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold font-Jost text-black">
                      Description:
                    </h3>
                    <p className="font-Jost text-black text-sm mt-2">
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default MyProfile;
