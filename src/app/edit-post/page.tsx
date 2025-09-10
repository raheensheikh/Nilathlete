"use client";
import GlobalBtn from "@/components/GlobalBtn";
import Layout from "@/components/Layout";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";
import { get } from "axios";

const campaignTypes = ["PhotoShoot", "VideoShoot", "Appearance", "Social"];
const jobTypes = ["remote", "on-site", "hybrid"];
const BASE_MEDIA_URL =
  "https://server1.appsstaging.com/3559/nilathlete/public/storage/";

const getImageUrl = (img) => {
  if (!img) return null;
  if (img.startsWith("http")) return img;
  return BASE_MEDIA_URL + img.replace(/^\/?/, "");
};

const EditPost = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = searchParams.get("id");

  // Form states
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [industry, setIndustry] = useState("");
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
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagSuggestions, setTagSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log("Job ID from params:", jobId);

  // Fetch job details on mount and pre-fill all fields
  useEffect(() => {
    if (!jobId) return;
    setLoading(true);
    apiHelper("GET", `job/${jobId}/details`)
      .then(({ response }) => {
        if (response) {
          console.log("Job details response:", response);
          const job = response.data.response.data;
          setIndustry(String(job?.industry?.id || ""));
          setPosition(job.position || "");
          setPayRange(job.pay_range || "");
          setDescription(job.description || "");
          setMinimumExperience(job.minimum_experience || "");
          setLocation(job.location || "");
          setLongitude(job.longitude || "");
          setLatitude(job.latitude || "");
          setJobType(job.job_type || "");
          setCampaignType(job.campaign_type || "");
          setSelectedTags(Array.isArray(job.tags) ? job.tags : []);
          setRequirements(
            Array.isArray(job.requirements) ? job.requirements.join(", ") : ""
          );
          setImagePreview(job.image_path ? getImageUrl(job.image_path) : null);
        } else {
          toast.error("Failed to fetch job details.");
        }
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch job data.");
        setLoading(false);
      });
  }, [jobId]);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleTagsInputChange = (e) => {
    const val = e.target.value;
    setTagsInput(val);
    if (val.length >= 2) {
      apiHelper("GET", `job/hashtag-suggestions?search=${val}`)
        .then(({ response }) => {
          setTagSuggestions(response?.data?.tags || []);
        })
        .catch(() => setTagSuggestions([]));
    } else {
      setTagSuggestions([]);
    }
  };

  // Add tag from suggestion
  const handleSuggestionClick = (tag) => {
    if (!selectedTags.includes(tag)) setSelectedTags([...selectedTags, tag]);
    setTagsInput("");
    setTagSuggestions([]);
  };

  // Remove a selected tag
  const handleRemoveTag = (tag) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  // Parse manual tags (comma-separated, # prefixed, valid)
  const parseManualTags = () =>
    tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(
        (t) => t.length > 1 && t.startsWith("#") && /^[#a-zA-Z0-9_]+$/.test(t)
      );
  // Parse requirements (comma-separated)
  const parseRequirements = () =>
    requirements
      .split(",")
      .map((r) => r.trim())
      .filter((r) => r.length > 0);

  // Update Post Handler
  const handleUpdatePost = () => {
    // Form validation
    if (!industry) return toast.warning("Please enter the Industry ID.");
    if (!position) return toast.warning("Please enter the Position.");
    if (!payRange) return toast.warning("Please enter the Pay Range.");
    if (!campaignType) return toast.warning("Please select the Campaign Type.");
    if (!description) return toast.warning("Please enter the Description.");
    const manualTags = parseManualTags();
    if (selectedTags.length === 0 && manualTags.length === 0)
      return toast.warning("Please enter or select at least one hashtag.");

    // Validate tags
    const invalidTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(
        (t) =>
          t.length > 0 && (!t.startsWith("#") || !/^#[a-zA-Z0-9_]+$/.test(t))
      );
    if (invalidTags.length > 0)
      return toast.warning(
        `These tags are invalid: ${invalidTags.join(
          ", "
        )}. Tags must start with # and contain only letters, numbers, or underscores.`
      );

    setLoading(true);
    const formData = new FormData();
    formData.append("industry_id", industry);
    formData.append("position", position);
    formData.append("pay_range", payRange);
    formData.append("description", description);
    if (image) formData.append("image", image);
    // Merge selected and manual tags, remove duplicates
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
    apiHelper(
      "POST",
      `job/${jobId}/update`,
      { Authorization: `Bearer ${token}` },
      formData
    )
      .then(({ response, error }) => {
        if (response && response.data.status === true) {
          toast.success(response.data.message || "Job updated successfully!");
          router.push("/dashboard");
        } else {
          toast.error(error || "Failed to update job post.");
        }
        setLoading(false);
      })
      .catch(() => {
        toast.error("An unexpected error occurred.");
        setLoading(false);
      });
  };

  return (
    <Layout>
      <div className="flex justify-center items-center min-h-full bg-gray-200 px-4">
        <div className="p-2 sm:p-6 rounded-lg w-full max-w-md border-2">
          <h2 className="text-center text-black text-3xl font-bold mb-4 font-Jost">
            Edit Post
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
                disabled={loading}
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
            disabled={loading}
          />
          {/* Position */}
          <input
            type="text"
            placeholder="Position"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
            disabled={loading}
          />
          {/* Pay Range */}
          <input
            type="text"
            placeholder="Pay Range (e.g. 300 - 400)"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={payRange}
            onChange={(e) => setPayRange(e.target.value)}
            required
            disabled={loading}
          />
          {/* Campaign Type Dropdown */}
          <select
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={campaignType}
            onChange={(e) => setCampaignType(e.target.value)}
            required
            disabled={loading}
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
            disabled={loading}
          />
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
                    disabled={loading}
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
            disabled={loading}
          />
          {/* Location */}
          <input
            type="text"
            placeholder="Location"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            disabled={loading}
          />
          {/* Longitude */}
          <input
            type="text"
            placeholder="Longitude"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            disabled={loading}
          />
          {/* Latitude */}
          <input
            type="text"
            placeholder="Latitude"
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            disabled={loading}
          />
          {/* Job Type Dropdown */}
          <select
            className="w-full font-Jost border border-[#FF5600] rounded-full px-4 py-2 mb-3 focus:outline-none"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            disabled={loading}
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
            disabled={loading}
          />
          {/* Description */}
          <textarea
            placeholder="Description"
            className="w-full font-Jost border border-[#FF5600] rounded-lg px-4 py-2 mb-3 h-20 focus:outline-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          ></textarea>
          {/* Submit Button */}
          <div className="flex justify-center">
            <GlobalBtn
              text={loading ? "Updating..." : "Update Post"}
              textColor="White"
              className="w-full font-Jost font-medium"
              onClick={handleUpdatePost}
              disabled={loading}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EditPost;
