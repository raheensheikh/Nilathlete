"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import GlobalBtn from "@/components/GlobalBtn";
import Layout from "@/components/Layout";
import { useRouter } from "next/navigation";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import ImageUploading from "react-images-uploading";
import TextFieldComp from "@/components/TextFieldComp";
import { MdMyLocation } from "react-icons/md";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import Select from "react-select";
import CustomDropdown from "@/components/CustomDropdown";

const MyProfileEdit = () => {
  const router = useRouter();

  const [categories, setCategories] = useState<
    { value: number; label: string }[]
  >([]);

  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    businessName: "",
    einNumber: "",
    industries: [] as number[],
    city: "",
    location: "",
    zipCode: "",
    bio: "",
    description: "",
    facebookLink: "",
    instagramLink: "",
    linkedinLink: "",
    sport: "",
    position: "",
    league: "",
    team: "",
    jerseyNumber: "",
    profileImg: "",
  });
  const [profileImg, setProfileImg] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [apiLoading, setApiLoading] = useState(false);

  // Load user profile on mount
  useEffect(() => {
    const userStr = localStorage.getItem("userProfile");
    if (!userStr) {
      toast.error("Profile data not found. Please log in again.");
      router.push("/auth/login");
      return;
    }
    try {
      const userData = JSON.parse(userStr);
      setUser(userData);

      // set form data
      setFormData({
        firstName: userData.first_name || "",
        lastName: userData.last_name || "",
        email: userData.email || "",
        phoneNumber: userData.phone_number || "",
        businessName: userData.business_name || "",
        einNumber: userData.ein_number || "",
        industries: Array.isArray(userData.industries)
          ? userData.industries.map((i: any) => i.id) // only ids
          : [],
        city: userData.city || "",
        location: userData.location || "",
        zipCode: userData.zip_code || "",
        bio: userData.company_bio || "",
        description: userData.description || "",
        facebookLink: userData.facebook_link || "",
        instagramLink: userData.instagram_link || "",
        linkedinLink: userData.linkedin_link || "",
        sport: userData.sport || "",
        position: userData.position || "",
        league: userData.league || "",
        team: userData.team || "",
        jerseyNumber: userData.jersey_number || "",
        profileImg: userData.profile_image || "",
      });

      // ✅ build categories list from same industries array
      if (Array.isArray(userData.industries)) {
        setCategories(
          userData.industries.map((i: any) => ({
            value: i.id,
            label: i.name,
          }))
        );
      }
    } catch {
      toast.error("Failed to load profile data.");
    }
    setLoading(false);
  }, [router]);

  const handleChange = (e: React.ChangeEvent<any>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Image selection handler
  const onImageChange = (imageList: any) => {
    setProfileImg(imageList);
  };

  const handleSaveDetails = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (apiLoading) return;

    // ✅ Only visible fields validation
    const requiredFields: { key: keyof typeof formData; label: string }[] = [
      { key: "businessName", label: "Business Name" },
      { key: "einNumber", label: "EIN Number" },
      { key: "industries", label: "Category" },
      { key: "city", label: "City" },
      { key: "location", label: "Location" },
      { key: "zipCode", label: "Zip Code" },
      { key: "bio", label: "Company Bio" },
      { key: "description", label: "Description" },
    ];

    for (const field of requiredFields) {
      const value = formData[field.key];
      if (
        (typeof value === "string" && !value.trim()) ||
        (Array.isArray(value) && value.length === 0)
      ) {
        toast.error(`${field.label} field can't be empty`);
        return;
      }
    }

    setApiLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Token not found. Please login again.");
        router.push("/auth/login");
        return;
      }

      const formDataPayload = new FormData();

      // Append fields
      for (const key in formData) {
        if (key === "profileImg" || key === "industries") continue;

        let fieldName = key;
        if (key === "bio") fieldName = "company_bio";
        if (key === "zipCode") fieldName = "zip_code";
        if (key === "einNumber") fieldName = "ein_number";
        if (key === "businessName") fieldName = "business_name";

        formDataPayload.append(
          fieldName,
          formData[key as keyof typeof formData] || ""
        );
      }

      // Industries (send as JSON string)
      if (formData.industries.length > 0) {
        formDataPayload.append(
          "industries",
          JSON.stringify(formData.industries)
        );
      }

      // Profile image
      if (profileImg.length > 0 && profileImg[0].file) {
        formDataPayload.append("profile_image", profileImg[0].file);
      }

      const { response, error } = await apiHelper(
        "POST",
        "profile/complete",
        { headers: { Authorization: `Bearer ${token}` } },
        formDataPayload
      );

      if (response?.data?.status) {
        localStorage.setItem(
          "userProfile",
          JSON.stringify(response.data.response.data)
        );
        toast.success("Profile updated successfully!");
        router.push("/profile");
      } else {
        toast.error(error || "Failed to update profile.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while updating profile.");
    }

    setApiLoading(false);
  };

  if (loading) {
    return (
      <Layout>
        <div>Loading profile...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col justify-center items-center min-h-screen bg-gray-200 p-4">
        <div className="editprofile flex justify-between items-center w-full max-w-6xl px-6 py-4">
          <h1 className="text-2xl font-Jost text-black font-bold">
            Edit Profile
          </h1>
          <GlobalBtn
            text={apiLoading ? "Saving..." : "Save Details"}
            onClick={handleSaveDetails}
            disabled={apiLoading}
          />
        </div>
        <div className="bg-white editProfile rounded-lg w-full max-w-6xl border overflow-hidden relative">
          <div className="relative w-full">
            <Image
              src="/images/bg-myprofile.png"
              alt="Banner"
              width={1000}
              height={200}
              className="w-full h-[180px] object-cover"
            />
            <div className="absolute left-6 bottom-[-40px] flex items-center">
              <ImageUploading
                multiple={false}
                value={profileImg}
                onChange={onImageChange}
                maxNumber={1}
                dataURLKey="data_url"
              >
                {({ imageList, onImageUpload }) => (
                  <div className="w-[150px] h-[150px] relative">
                    <button
                      type="button"
                      onClick={onImageUpload}
                      className="w-full h-full rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-300 flex items-center justify-center"
                      title="Edit image"
                    >
                      {imageList[0] ? (
                        <img
                          src={imageList[0].data_url}
                          alt="Profile"
                          className="object-cover w-full h-full rounded-full"
                        />
                      ) : user?.profile_image ? (
                        <Image
                          src={user.profile_image}
                          alt="Profile"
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
                      <span className="absolute bottom-3 right-3 bg-[#FF5600] text-white rounded-full p-2 shadow-lg">
                        <img
                          src="/images/editicon.png"
                          alt=""
                          width="20"
                          height="20"
                        />
                      </span>
                    </button>
                  </div>
                )}
              </ImageUploading>
            </div>
          </div>

          <div className="p-6 pt-14 bg-gray-200">
            <h2 className="text-xl font-semibold text-black font-Jost ml-4">
              {formData.firstName} {formData.lastName}
            </h2>
            <form
              onSubmit={handleSaveDetails}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-4 mt-5"
            >
              {/* Left Column */}
              <div className="flex flex-col gap-4">
                <TextFieldComp
                  label="Business Name"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                />
                <TextFieldComp
                  label="EIN Number"
                  name="einNumber"
                  value={formData.einNumber}
                  onChange={handleChange}
                />
                {/* <TextFieldComp
                  label="Category"
                  name="industries"
                  value={formData.industries}
                  onChange={handleChange}
                /> */}
                <CustomDropdown
                  className="editSelect" // <-- extra class bheji
                  label="Category"
                  value={
                    formData.industries.length > 0 ? formData.industries[0] : ""
                  }
                  onChange={(value) => {
                    setFormData({ ...formData, industries: [Number(value)] });
                  }}
                  options={[
                    { value: 1, label: "Music" },
                    { value: 2, label: "Animals" },
                    { value: 3, label: "Technology" },
                    { value: 4, label: "Travel" },
                  ]}
                  // error={errors.industries}
                />
                <TextFieldComp
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                />
                <div className="relative">
                  <TextFieldComp
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                  />
                  <MdMyLocation className="absolute right-3 top-10 transform -translate-y-1/2 text-[#FF5600]" />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-4">
                <TextFieldComp
                  label="Zip Code"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                />
                <TextFieldComp
                  label="Company Bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  textarea={true}
                />
                <TextFieldComp
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  textarea={true}
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MyProfileEdit;
