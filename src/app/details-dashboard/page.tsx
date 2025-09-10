"use client";
import React, { useEffect, useState } from "react";
import { Card, Chip } from "@mui/material";
import Layout from "@/components/Layout";
import GlobalBtn from "@/components/GlobalBtn";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";
import ConfirmationModal from "@/components/ConfirmationModal";
import { FaCheckCircle } from "react-icons/fa";
import { images } from "../../../public/images";

const BASE_MEDIA_URL =
  "https://server1.appsstaging.com/3559/nilathlete/public/storage/";

const getImageUrl = (img) => {
  if (!img) return "/images/user-pfp.png";
  if (img.startsWith("http")) return img;
  return BASE_MEDIA_URL + img.replace(/^\/?/, "");
};

const JobDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = searchParams.get("id");

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMarkModalOpen, setIsMarkModalOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (jobId) fetchJobDetails(jobId);
  }, [jobId]);

  const fetchJobDetails = async (id) => {
    setLoading(true);
    try {
      const { response, error } = await apiHelper("GET", `job/${id}/details`);
      if (response && response.data.status === true) {
        setJob(response.data.response.data);
      } else {
        toast.error(error || "Could not load job details.");
        setJob(null);
      }
    } catch {
      toast.error("An unexpected error occurred while loading job details.");
      setJob(null);
    }
    setLoading(false);
  };

  const handleMarkCompleted = async () => {
    setProcessing(true);
    try {
      const { response, error } = await apiHelper(
        "PUT",
        `job/${job.id}/mark-job-as-fulfilled`
      );
      if (response && response.data.status === true) {
        toast.success("Job marked as completed!");
        fetchJobDetails(job.id); // Refresh details
      } else {
        toast.error(error || "Failed to mark as completed.");
      }
    } catch {
      toast.error("Something went wrong.");
    }
    setProcessing(false);
    setIsMarkModalOpen(false);
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-12 text-center text-lg text-gray-700 font-Jost">
          Loading job details...
        </div>
      </Layout>
    );
  }

  if (!job) {
    return (
      <Layout>
        <div className="p-12 text-center text-lg text-red-500 font-Jost">
          Could not load job details. Please try again.
          <GlobalBtn
            text="Back to Listings"
            className="mt-6"
            onClick={() => router.push("/job-listings")}
          />
        </div>
      </Layout>
    );
  }

  const {
    business = {},
    position = "",
    job_type = "",
    campaign_type = "",
    industry = {},
    pay_range = "",
    location = "",
    longitude = "",
    latitude = "",
    description = "",
    tags = [],
    requirements = [],
    minimum_experience = "",
    status = "",
    image_path = "",
    created_at = "",
    applications = [],
  } = job;

  const jobImage =
    image_path && image_path !== "null"
      ? getImageUrl(image_path)
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          position || "Job"
        )}`;

  const businessImg = business?.profile_image
    ? getImageUrl(business.profile_image)
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
        business?.business_name || "Business"
      )}`;

  return (
    <Layout>
      <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">
        {/* Job Details Card */}
        <Card className="p-4 mb-6 shadow-md rounded-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Left - Job Info */}
            <div className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="w-[35px] h-[35px] rounded-full bg-[#FF5600] flex items-center justify-center">
                  <Image
                    src={images.homeCardIcon}
                    alt="homeCardIcon"
                    className="h-[20px] w-auto"
                  />
                </div>
                <h5 className="text-lg font-Inter font-bold text-orange-600">
                  {position}
                </h5>
                <span className="text-sm font-Inter font-bold">
                  {pay_range}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-1">
                <Image
                  src={jobImage}
                  alt={business?.business_name || "Business"}
                  width={40}
                  height={40}
                  className="rounded-full border"
                  unoptimized={jobImage.startsWith("http")}
                />
                <p className="font-Inter text-sm">
                  {business?.business_name || "Business"} • {location}
                </p>
                <div className="flex gap-2 mt-2">
                  <Chip
                    label={job_type}
                    style={{ backgroundColor: "#FF5600", color: "white" }}
                    className="font-Inter text-white"
                  />
                  <Chip
                    label={campaign_type}
                    variant="outlined"
                    className="text-[#FF5600] border-2 border-[#FF5600]"
                  />
                </div>
              </div>
              {/* Meta Info */}
              <div className="mt-2 text-xs text-gray-500 font-Inter">
                {industry?.name && (
                  <>
                    Industry: <b>{industry.name}</b> |{" "}
                  </>
                )}
                {minimum_experience && (
                  <>
                    Experience: <b>{minimum_experience} yrs</b> |{" "}
                  </>
                )}
                <span>
                  Status:
                  <span
                    className={
                      status === "fulfilled"
                        ? "text-green-600 font-semibold"
                        : status === "open"
                        ? "text-yellow-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {status}
                  </span>
                </span>
              </div>
              <p className="mt-2 text-sm max-w-full font-Inter">
                {description}
              </p>
              {/* Tags */}
              {Array.isArray(tags) && tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag, idx) => (
                    <Chip
                      key={idx}
                      label={tag}
                      size="small"
                      style={{
                        background: "#FFF0E5",
                        color: "#FF5600",
                        border: "1px solid #FF5600",
                        fontWeight: 500,
                      }}
                      className="font-Jost"
                    />
                  ))}
                </div>
              )}
              {/* Requirements */}
              {Array.isArray(requirements) && requirements.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-Jost text-lg font-bold mb-1">
                    Requirements
                  </h4>
                  <ul className="list-disc ml-6 font-Jost text-base text-[#444]">
                    {requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {/* Actions */}
            <div className="flex flex-col gap-3 min-w-[180px]">
              <GlobalBtn
                text={`${applications?.length || 0} Applications Received`}
                textColor="white"
                className="opacity-45 font-regular w-full font-Inter"
                disabled
              />
              <GlobalBtn
                text="Mark As Completed"
                textColor="white"
                className="w-full font-Jost font-medium"
                onClick={() => setIsMarkModalOpen(true)}
                disabled={job?.status === "fulfilled" || processing}
              />
              {/* Confirmation Modal */}
              <ConfirmationModal
                isOpen={isMarkModalOpen}
                onClose={() => setIsMarkModalOpen(false)}
                title="Mark Job As Completed"
                message="Are you sure you want to mark this job as completed?"
                onPrimaryClick={handleMarkCompleted}
                onSecondaryClick={() => setIsMarkModalOpen(false)}
                icon={<FaCheckCircle className="text-white text-6xl" />}
                headerBgColor="bg-[#0B192C]"
                textColor="text-gray-800"
                buttonBgColor="bg-orange-500"
                buttonHoverColor="hover:bg-orange-600"
              />
            </div>
          </div>
        </Card>

        {/* Applicants List */}
        <div className="p-4 sm:p-6 rounded-lg bg-white shadow mb-6">
          <h3 className="font-Jost text-lg font-bold mb-4 text-[#000]">
            Applicants
          </h3>
          {applications && applications.length === 0 ? (
            <p className="text-gray-400 font-Jost">No applications yet.</p>
          ) : (
            (applications || []).map((app, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-3 border-b last:border-b-0 space-y-2 sm:space-y-0"
              >
                <div className="flex items-center gap-4">
                  <Image
                    width={50}
                    height={50}
                    src={getImageUrl(app?.user?.profile_image)}
                    alt={app?.user?.first_name || "Applicant"}
                    className="rounded-full w-[50px] h-[50px] object-cover border"
                    unoptimized={true}
                  />
                  <div>
                    <h5 className="text-[18px] font-semibold font-Jost text-[#000]">
                      {app?.user?.first_name || "Unknown"}
                    </h5>
                    <p className="text-[16px] font-Jost text-[#666]">
                      {app?.email || ""}
                    </p>
                    {app?.resume && (
                      <a
                        href={app.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FF5600] underline text-xs mt-1 block"
                      >
                        View Resume
                      </a>
                    )}
                  </div>
                </div>
                <GlobalBtn
                  text="View Details"
                  textColor="white"
                  className="w-full sm:w-auto font-Jost font-medium"
                  onClick={() =>
                    router.push(
                      `/profile-details?id=${app?.user?.id}&jobId=${job.id}`
                    )
                  }
                />
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default JobDetails;
