"use client";
import GlobalBtn from "@/components/GlobalBtn";
import Layout from "@/components/Layout";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";

const campaignTypes = ["PhotoShoot", "VideoShoot", "Appearance", "Social"];
const jobTypes = ["remote", "on-site", "hybrid"];

const AddNewPost = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [industry, setIndustry] = useState(""); // industry_id (number as string)
  const [position, setPosition] = useState("");
  const [payRange, setPayRange] = useState("");
  const [description, setDescription] = useState("");
  const [minimumExperience, setMinimumExperience] = useState("");
  const [location, setLocation] = useState("");
  const [longitude, setLongitude] = useState("");
  const [latitude, setLatitude] = useState("");
  const [jobType, setJobType] = useState("");
  const [campaignType, setCampaignType] = useState("");
  const [requirements, setRequirements] = useState("");
  const [tagsInput, setTagsInput] = useState(""); 
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagSuggestions, setTagSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Fetch tag suggestions from API
  const handleTagsInputChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const val = e.target.value;
    setTagsInput(val);
    if (val.length >= 2) {
      try {
        const { response } = await apiHelper(
          "GET",
          `job/hashtag-suggestions?search=${val}`
        );
        if (response?.data?.tags) {
          setTagSuggestions(response.data.tags);
        }
      } catch {
        setTagSuggestions([]);
      }
    } else {
      setTagSuggestions([]);
    }
  };

  const handleSuggestionClick = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      setSelectedTags((prev) => [...prev, tag]);
    }
    setTagsInput("");
    setTagSuggestions([]);
  };

  const handleRemoveTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  // Helper: parse comma-separated tags as array, filter/format
  const parseManualTags = () =>
    tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(
        (t) => t.length > 1 && t.startsWith("#") && /^[#a-zA-Z0-9_]+$/.test(t) // ensure valid tag format
      );

  // Helper: parse requirements
  const parseRequirements = () =>
    requirements
      .split(",")
      .map((r) => r.trim())
      .filter((r) => r.length > 0);

  // Submit POST API
  const handleCreatePost = async () => {
    // 1. Field validations
    if (!industry) {
      toast.warning("Please enter the Industry ID.");
      return;
    }
    if (!position) {
      toast.warning("Please enter the Position.");
      return;
    }
    if (!payRange) {
      toast.warning("Please enter the Pay Range.");
      return;
    }
    if (!campaignType) {
      toast.warning("Please select the Campaign Type.");
      return;
    }
    if (!description) {
      toast.warning("Please enter the Description.");
      return;
    }

    const manualTags = parseManualTags();

    // 2. At least one tag required
    if (selectedTags.length === 0 && manualTags.length === 0) {
      toast.warning("Please enter or select at least one hashtag.");
      return;
    }

    // 3. Check for invalid tags (not starting with # or invalid chars)
    const invalidTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(
        (t) =>
          t.length > 0 && (!t.startsWith("#") || !/^#[a-zA-Z0-9_]+$/.test(t))
      );
    if (invalidTags.length > 0) {
      toast.warning(
        `These tags are invalid: ${invalidTags.join(
          ", "
        )}. Tags must start with # and contain only letters, numbers, or underscores.`
      );
      return;
    }

    // Proceed if all valid
    setLoading(true);
    const formData = new FormData();
    formData.append("industry_id", industry);
    formData.append("position", position);
    formData.append("pay_range", payRange);
    formData.append("description", description);
    if (image) formData.append("image", image);

    const allTags = Array.from(new Set([...selectedTags, ...manualTags]));
    formData.append("tags", JSON.stringify(allTags));
    formData.append("campaign_type", campaignType);
    formData.append("minimum_experience", minimumExperience);
    formData.append("location", location);
    formData.append("longitude", longitude);
    formData.append("latitude", latitude);
    formData.append("job_type", jobType);
    formData.append("requirements", JSON.stringify(parseRequirements()));

    const token = localStorage.getItem("token");
    try {
      const { response, error } = await apiHelper(
        "POST",
        "job/create",
        { Authorization: `Bearer ${token}` },
        formData
      );
      if (response && response.data.status === true) {
        toast.success(response.data.message || "Job created successfully!");
        router.push("/dashboard");
      } else {
        toast.error(error || "Failed to create job post.");
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-full bg-gray-200 px-4">
        <div className="p-2 sm:p-6 rounded-lg w-full max-w-md border-2">
          <h2 className="text-center text-black text-3xl font-bold mb-4 font-Jost">
            Add New Post
          </h2>

          {/* Image Upload */}
          <div className="relative bg-[#FFD3BD] p-4 rounded-lg text-center cursor-pointer mb-4 shadow-lg">
            <label className="cursor-pointer flex flex-col items-center">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Uploaded"
                  className="w-full h-32 object-cover rounded-lg"
                />
              ) : (
                <>
                  <FaCloudUploadAlt size={30} />
                  <p className="text-sm font-Jost text-black font-semibold">
                    Upload Image
                  </p>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
            </label>
          </div>

          {/* Industry */}
          <input
            type="number"
            placeholder="Industry ID (e.g. 4)"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
          />

          {/* Position */}
          <input
            type="text"
            placeholder="Position"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />

          {/* Pay Range */}
          <input
            type="text"
            placeholder="Pay Range (e.g. 300 - 400)"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={payRange}
            onChange={(e) => setPayRange(e.target.value)}
            required
          />

          {/* Campaign Type Dropdown */}
          <select
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={campaignType}
            onChange={(e) => setCampaignType(e.target.value)}
            required
          >
            <option value="">Select Campaign Type</option>
            {campaignTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {/* Tags input + suggestions */}
          <input
            type="text"
            placeholder="Type # and tag, or select from suggestions"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-1 focus:outline-none"
            value={tagsInput}
            onChange={handleTagsInputChange}
          />
          {/* Tag Suggestions Dropdown */}
          {tagSuggestions.length > 0 && (
            <div className="bg-white border rounded shadow mt-1 max-h-28 overflow-y-auto z-10">
              {tagSuggestions.map((tag) => (
                <div
                  key={tag}
                  className="p-2 hover:bg-orange-100 cursor-pointer"
                  onClick={() => handleSuggestionClick(tag)}
                >
                  {tag}
                </div>
              ))}
            </div>
          )}

          {/* Selected Tags */}
          {selectedTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2 mt-2">
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#FF5600] text-white px-3 py-1 rounded-full flex items-center text-xs"
                >
                  {tag}
                  <button
                    type="button"
                    className="ml-2 focus:outline-none"
                    onClick={() => handleRemoveTag(tag)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Minimum Experience */}
          <input
            type="number"
            placeholder="Minimum Experience"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={minimumExperience}
            onChange={(e) => setMinimumExperience(e.target.value)}
          />

          {/* Location */}
          <input
            type="text"
            placeholder="Location"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          {/* Longitude */}
          <input
            type="text"
            placeholder="Longitude"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
          />

          {/* Latitude */}
          <input
            type="text"
            placeholder="Latitude"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
          />

          {/* Job Type Dropdown */}
          <select
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="">Select Job Type</option>
            {jobTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {/* Requirements */}
          <input
            type="text"
            placeholder="Comma separated requirements"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
          />

          {/* Description */}
          <textarea
            placeholder="Description"
            className="w-full font-Jost border border-[#FF5600] rounded-lg px-4 py-2 mb-3 h-20 focus:outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <div className="flex justify-center">
            <GlobalBtn
              text={loading ? "Creating..." : "Create Post"}
              textColor="White"
              className="w-full font-Jost font-medium"
              onClick={handleCreatePost}
              disabled={loading}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AddNewPost;
