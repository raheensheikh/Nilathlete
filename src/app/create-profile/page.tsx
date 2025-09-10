"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ImageUploading from "react-images-uploading";
import Image from "next/image";
import { images } from "../../../public/images";
import { apiHelper } from "@/services";
import Button from "@/components/GlobalBtn";
import CustomTextField from "@/components/CustomTextField";
import CustomDropdown from "@/components/CustomDropdown";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import Select from "react-select";

// Google Places Autocomplete
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";

const CreateProfile = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    businessName: "",
    einNumber: "",
    category: "",
    industries: [] as number[], // now array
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
  });

  const [profileImg, setProfileImg] = useState([]);
  const maxNumber = 69;
  const [errors, setErrors] = useState({} as Record<string, string>);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  // Multi-value fields
  const [industries, setIndustries] = useState([]);
  const [hobbies, setHobbies] = useState([]);
  const [interests, setInterests] = useState([]);
  const [colleges, setColleges] = useState([]);
  const [portfolios, setPortfolios] = useState([]);
  const [awards, setAwards] = useState([]);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedEmail = localStorage.getItem("userEmail");

    if (storedToken) {
      setToken(storedToken);
    } else {
      toast.error("You are not authorized. Please login again.");
      router.push("/auth/login");
    }

    if (storedEmail) {
      setFormData((prev) => ({ ...prev, email: storedEmail }));
    }
  }, [router]);

  // Google Places Autocomplete hook
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions,
  } = usePlacesAutocomplete({
    debounce: 300,
  });

  // const handleLocationSelect = async (address: string) => {
  //   setValue(address, false); // stop searching more
  //   clearSuggestions();
  //   setFormData((prev) => ({ ...prev, location: address }));

  //   try {
  //     const results = await getGeocode({ address });
  //     const { lat, lng } = await getLatLng(results[0]);
  //     console.log("Selected location coordinates:", lat, lng);
  //   } catch (error) {
  //     console.log("Error getting location:", error);
  //   }
  // };
  const handleLocationSelect = async (address: string) => {
    setValue(address, false);
    clearSuggestions();
    setFormData((prev) => ({ ...prev, location: address }));
    try {
      const results = await getGeocode({ address });
      const { lat, lng } = await getLatLng(results[0]);
      console.log("Selected location coordinates:", lat, lng);
    } catch (error) {
      console.log("Error getting location:", error);
    }
  };

  const validateForm = () => {
    let newErrors: Record<string, string> = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required.";
    if (formData.firstName.length > 30)
      newErrors.firstName = "Max 30 characters allowed.";

    if (!formData.lastName.trim())
      newErrors.lastName = "Last name is required.";
    if (formData.lastName.length > 30)
      newErrors.lastName = "Max 30 characters allowed.";

    if (!formData.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid.";

    if (!formData.businessName.trim())
      newErrors.businessName = "Business name is required.";
    if (formData.businessName.length > 30)
      newErrors.businessName = "Max 30 characters allowed.";

    if (!formData.einNumber.trim())
      newErrors.einNumber = "EIN number is required.";
    if (formData.einNumber.length > 9)
      newErrors.einNumber = "Max 9 digits allowed.";

    if (!formData.industries)
      newErrors.industries = "Category selection is required.";

    if (!formData.location.trim()) newErrors.location = "Location is required.";

    if (!formData.zipCode.trim()) newErrors.zipCode = "Zip code is required.";

    if (!formData.bio.trim()) newErrors.bio = "Company bio is required.";
    if (formData.bio.length > 275)
      newErrors.bio = "Max 275 characters allowed.";

    if (!formData.description.trim())
      newErrors.description = "Description is required.";
    if (formData.description.length > 275)
      newErrors.description = "Max 275 characters allowed.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onChange = (imageList: any) => {
    setProfileImg(imageList);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !token) return;

    setLoading(true);
    const formDataPayload = new FormData();

    // Append single fields
    Object.entries({
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone_number: formData.phoneNumber,
      business_name: formData.businessName,
      ein_number: formData.einNumber,
      city: formData.city,
      location: formData.location,
      zip_code: formData.zipCode,
      company_bio: formData.bio,
      description: formData.description,
      facebook_link: formData.facebookLink,
      instagram_link: formData.instagramLink,
      linkedin_link: formData.linkedinLink,
      sport: formData.sport,
      position: formData.position,
      league: formData.league,
      team: formData.team,
      jersey_number: formData.jerseyNumber,
    }).forEach(([key, value]) => formDataPayload.append(key, value));

    // Profile image
    if (profileImg.length > 0)
      formDataPayload.append("profile_image", profileImg[0].file);

    // Multi-value fields
    industries.forEach((industry, i) =>
      formDataPayload.append(`industries[${i}]`, industry.id || industry)
    );
    hobbies.forEach((hobby, i) =>
      formDataPayload.append(`hobbies[${i}]`, hobby.tag || hobby)
    );
    interests.forEach((interest, i) =>
      formDataPayload.append(`interests[${i}]`, interest.title || interest)
    );
    colleges.forEach(
      (file, i) =>
        file instanceof File && formDataPayload.append(`colleges[${i}]`, file)
    );
    portfolios.forEach(
      (file, i) =>
        file instanceof File && formDataPayload.append(`portfolios[${i}]`, file)
    );
    awards.forEach(
      (file, i) =>
        file instanceof File &&
        formDataPayload.append(`achievement_awards[${i}]`, file)
    );
    formDataPayload.append("industries", JSON.stringify(formData.industries));

    try {
      const { response, error } = await apiHelper(
        "POST",
        "profile/complete",
        {},
        formDataPayload
      );

      if (response && response.data.status === true) {
        toast.success("Profile created successfully!");
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.response.data)
        );
        router.push("/subscription-page");
      } else {
        toast.error(error || "Failed to create profile.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
      console.error("Profile creation error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1B2A] px-4">
      <div className="w-full max-w-xl text-center">
        <h2 className="text-white text-[30px] font-bold mb-5 font-Jost">
          Create Profile
        </h2>

        {/* Profile Image */}
        <div className="relative mx-auto mb-5 items-center justify-center w-[100%] flex flex-col gap-2">
          <ImageUploading
            multiple={false}
            value={profileImg}
            onChange={onChange}
            maxNumber={maxNumber}
            dataURLKey="data_url"
          >
            {({ imageList, onImageUpload }) => (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={onImageUpload}
                  className="w-[150px] h-[150px] rounded-[50%] border-[5px] border-[#FF5600] bg-btnBlue flex items-center justify-center profile-img-main"
                >
                  {!imageList[0] ? (
                    <Image
                      src={images.cameraIcon}
                      className="w-[30px]"
                      alt="icon"
                    />
                  ) : (
                    <img
                      src={imageList[0]?.data_url}
                      alt="profile"
                      className="w-full h-full object-cover rounded-[50%]"
                    />
                  )}
                </button>

                {/* Show runtime text if image uploaded */}
                {imageList[0] && (
                  <p className="text-green-400 font-medium">
                    Uploaded Profile Picture
                  </p>
                )}
              </div>
            )}
          </ImageUploading>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-h-[400px] overflow-y-scroll px-2 sm:px-6"
        >
          {/* First Name */}
          <CustomTextField
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({
                ...formData,
                firstName: e.target.value.slice(0, 30),
              })
            }
            maxLength={30}
            error={errors.firstName}
          />

          {/* Last Name */}
          <CustomTextField
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({
                ...formData,
                lastName: e.target.value.slice(0, 30),
              })
            }
            maxLength={30}
            error={errors.lastName}
          />

          {/* Email (readonly) */}
          <CustomTextField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            readOnly
            className="cursor-not-allowed"
          />

          {/* Business Name */}
          <CustomTextField
            label="Business Name"
            name="businessName"
            value={formData.businessName}
            onChange={(e) =>
              setFormData({
                ...formData,
                businessName: e.target.value.slice(0, 30),
              })
            }
            maxLength={30}
            error={errors.businessName}
          />

          {/* EIN Number */}
          <CustomTextField
            label="EIN Number"
            name="einNumber"
            value={formData.einNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                einNumber: e.target.value.replace(/\D/g, "").slice(0, 9), // digits only
              })
            }
            maxLength={9}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            error={errors.einNumber}
          />

          <CustomDropdown
            label="Category"
            value={formData.industries.length > 0 ? formData.industries[0] : ""}
            onChange={(value) => {
              setFormData({ ...formData, industries: [Number(value)] });
            }}
            options={[
              { value: 1, label: "Music" },
              { value: 2, label: "Animals" },
              { value: 3, label: "Technology" },
              { value: 4, label: "Travel" },
            ]}
            error={errors.industries}
          />

          {/* <div className="relative">
            <div className="absolute left-3 top-3 text-[#FF5600]">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
              }}
              placeholder="Enter your location"
              className="w-full pl-10 pr-4 py-3 text-white bg-transparent border border-gray-500 rounded-full outline-none focus:border-[#FF5600]"
            />

            {status === "OK" && (
              <ul className="absolute bg-[#0D1B2A] text-white left-0 right-0 mt-1 border border-gray-500 rounded-md z-50 max-h-48 overflow-y-auto">
                {data.map((suggestion) => (
                  <li
                    key={suggestion.place_id}
                    className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                    onClick={() => handleLocationSelect(suggestion.description)}
                  >
                    {suggestion.description}
                  </li>
                ))}
              </ul>
            )}
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location}</p>
            )}
          </div> */}
          {/* Location with Google autocomplete */}
          <div className="relative">
            <div className="absolute left-3 top-3 text-[#FF5600]">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value); // update autocomplete
                setFormData((prev) => ({ ...prev, location: e.target.value })); // update formData
              }}
              onClick={() => {
                if (!ready) toast.info("Loading Google Places…");
              }}
              placeholder="Enter your location"
              className="w-full pl-10 pr-4 py-3 text-white bg-transparent border border-gray-500 rounded-full outline-none focus:border-[#FF5600]"
            />

            {status === "OK" && (
              <ul className="absolute bg-[#0D1B2A] text-white left-0 right-0 mt-1 border border-gray-500 rounded-md z-50 max-h-48 overflow-y-auto">
                {data.map((suggestion) => (
                  <li
                    key={suggestion.place_id}
                    className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
                    onClick={() => handleLocationSelect(suggestion.description)}
                  >
                    {suggestion.description}
                  </li>
                ))}
              </ul>
            )}
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location}</p>
            )}
          </div>

          {/* Zip Code */}
          <CustomTextField
            label="Zip Code"
            name="zipCode"
            value={formData.zipCode}
            onChange={(e) =>
              setFormData({
                ...formData,
                zipCode: e.target.value.replace(/\D/g, ""),
              })
            }
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            error={errors.zipCode}
          />

          <CustomTextField
            label="City"
            name="city"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            type="text"
            inputMode="text"
            error={errors.city}
          />
          {/* Bio */}
          <CustomTextField
            label="Company Bio"
            type="textarea"
            name="bio"
            value={formData.bio}
            onChange={(e) =>
              setFormData({ ...formData, bio: e.target.value.slice(0, 275) })
            }
            maxLength={275}
            error={errors.bio}
          />

          {/* Description */}
          <CustomTextField
            label="Description"
            type="textarea"
            name="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value.slice(0, 275),
              })
            }
            maxLength={275}
            error={errors.description}
          />

          <Button
            text={loading ? "Creating Profile..." : "Submit"}
            onClick={handleSubmit}
            disabled={loading}
            className="w-full mt-4"
          />
        </form>
      </div>
    </div>
  );
};

export default CreateProfile;
