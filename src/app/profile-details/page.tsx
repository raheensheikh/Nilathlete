// // "use client";
// // import React, { useState } from "react";
// // import { Button, Card, Avatar } from "@mui/material";
// // import { FaPhone, FaEnvelope } from "react-icons/fa";
// // import Layout from "@/components/Layout";
// // import { CircularProgress } from "@mui/material";
// // import GlobalBtn from "@/components/GlobalBtn";
// // import ConfirmationModal from "@/components/ConfirmationModal";
// // import { IoClose } from "react-icons/io5";
// // import { useRouter } from "next/navigation";

// // const skills = [
// //     { name: "PHP", value: 86 },
// //     { name: "Java", value: 48 },
// //     { name: "MySQL", value: 76 },
// //     { name: "React", value: 34 },
// //     { name: "CSS", value: 86 },
// // ];

// // const ProfileDetails = () => {
// //     const [isModalOpen, setIsModalOpen] = useState(false);
// //     const [isRejectedModalOpen, setIsRejectedModalOpen] = useState(false);
// //     const router = useRouter();

// //     const handlePrimaryClick = () => {
// //         router.push("/profile-created-screen");
// //         setIsModalOpen(false);
// //     };

// //     const handleSecondaryClick = () => {
// //         router.push("/dashboard");
// //         setIsModalOpen(false);
// //     };

// //     const handleSecondaryTwoClick = () => {
// //         router.push("/details-dashboard");
// //         setIsRejectedModalOpen(false);
// //     };

// //     return (
// //         <Layout>
// //             <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-lg">
// //                 <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
// //                     <div className="flex flex-col items-center gap-4 flex-wrap sm:flex-nowrap sm:items-start">
// //                         <Avatar src="images/user-pfp.png" alt="John Smith" className="w-16 h-16" />
// //                         <div className="text-center sm:text-left">
// //                             <h2 className="text-xl font-Jost font-semibold text-[#000]">John Smith</h2>
// //                             <p className="font-Inter text-sm text-black">
// //                                 Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio ratione nostrum corporis illum reprehenderit aspernatur eveniet dolore rerum quidem! Placeat, magnam iste. Fugiat fugit aut quam molestias vitae quas ipsa! Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus reiciendis excepturi ipsum blanditiis cupiditate neque tempora!
// //                             </p>
// //                         </div>
// //                     </div>

// //                     <div className="flex gap-2">
// //                         <GlobalBtn text="Accept" textColor="white" className="font-Jost font-medium" onClick={() => setIsModalOpen(true)} />
// //                         <GlobalBtn text="Reject" textColor="#FF5600" hoverColor="" onClick={() => setIsRejectedModalOpen(true)} bgColor="transparent" className="font-Jost font-medium border border-[#FF5600]" />
// //                     </div>
// //                 </div>

// //                 <ConfirmationModal
// //                     isOpen={isModalOpen}
// //                     onClose={() => setIsModalOpen(false)}
// //                     title="Successfully"
// //                     message="Resume Submitted Successfully"
// //                     onPrimaryClick={handlePrimaryClick}
// //                     onSecondaryClick={handleSecondaryClick}
// //                     icon={<IoClose size={30} className="text-white" />}
// //                 />
// //                 <ConfirmationModal
// //                     isOpen={isRejectedModalOpen}
// //                     onClose={() => setIsRejectedModalOpen(false)}
// //                     title="Rejected"
// //                     message="Resume Submission Unsuccessful"
// //                     onPrimaryClick={handleSecondaryClick}
// //                     onSecondaryClick={handleSecondaryTwoClick}
// //                     icon={<IoClose size={30} className="text-white" />}
// //                 />

// //                 <div className="flex flex-wrap justify-center sm:justify-start gap-4 my-4">
// //                     <FaEnvelope className="text-white text-3xl p-2 bg-orange-500 rounded-2xl" />
// //                     <FaPhone className="text-white text-3xl p-2 bg-orange-500 rounded-2xl" />
// //                     <img src="/images/location-vector.png" className="p-2 bg-orange-500 rounded-2xl" />
// //                 </div>

// //                 <Card className="p-4 bg-black text-white flex justify-between items-center w-full sm:w-[15rem]" style={{ borderRadius: '10px', backgroundColor: '#0B192C' }}>
// //                     <div>
// //                         <h4 className="text-white font-Jost font-medium">My Resume</h4>
// //                         <p className="text-sm text-white font-Jost">david_resume.pdf</p>
// //                     </div>
// //                 </Card>

// //                 <div>
// //                     <h3 className="text-xl font-Jost font-medium mt-6">Skills</h3>
// //                     <div className="grid grid-cols-1 sm:grid-cols-7 gap-4 mt-4">
// //                         {skills.map((skill, index) => (
// //                             <Card key={index} style={{ backgroundColor: '#0B192C', borderRadius: '10px' }} className="p-4 text-center text-white flex flex-col items-center">
// //                                 <div className="relative">
// //                                     <CircularProgress
// //                                         variant="determinate"
// //                                         value={80}
// //                                         color="warning"
// //                                         size={80}
// //                                         thickness={5}
// //                                         className="absolute text-gray-700"
// //                                     />
// //                                     <CircularProgress
// //                                         variant="determinate"
// //                                         value={skill.value}
// //                                         size={80}
// //                                         color="warning"
// //                                         thickness={5}
// //                                     />
// //                                     <div className="absolute inset-0 flex items-center text-white justify-center text-lg font-bold">
// //                                         {skill.value}%
// //                                     </div>
// //                                 </div>
// //                                 <p className="mt-2 text-white font-Jost font-medium">{skill.name}</p>
// //                             </Card>
// //                         ))}
// //                     </div>
// //                 </div>

// //                 <div className="mt-6 font-Jost text-black text-center sm:text-left">
// //                     <p>johnsmith@gmail.com</p>
// //                     <p>+1 234 567 8963</p>
// //                     <p>December 25, 1990</p>
// //                     <p>199 Water Street 24TH, New York</p>
// //                     <p>Education: BSCS</p>
// //                     <p>Institution: ABC Institute</p>
// //                     <p>Certifications and License: XYZ</p>
// //                 </div>
// //             </div>
// //         </Layout>
// //     );
// // };

// // export default ProfileDetails;

"use client";
import { useSearchParams } from "next/navigation";
import { apiHelper } from "@/services";
import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import GlobalBtn from "@/components/GlobalBtn";
import Image from "next/image";
import ConfirmationModal from "@/components/ConfirmationModal";
import { IoClose } from "react-icons/io5";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
const BASE_MEDIA_URL =
  "https://server1.appsstaging.com/3559/nilathlete/public/storage/";
const getImageUrl = (img) => {
  if (!img) return "/images/user-pfp.png";
  if (img.startsWith("http")) return img;
  return BASE_MEDIA_URL + img.replace(/^\/?/, "");
};

const ProfileDetails = () => {
  const searchParams = useSearchParams();
  const applicantUserId = searchParams.get("id");
  const jobId = searchParams.get("jobId");
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [applicant, setApplicant] = useState(null);

  // Modal state
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const fetchApplicant = async () => {
      setLoading(true);
      if (!applicantUserId || !jobId) return setLoading(false);

      const { response, error } = await apiHelper(
        "GET",
        `job/${jobId}/details`
      );
      if (response && response.data.status === true) {
        const jobData = response.data.response.data;
        const applications = jobData.applications || [];
        // Find applicant by user id
        const found = applications.find(
          (app) => String(app?.user?.id) === String(applicantUserId)
        );
        setApplicant(found || null);
      } else {
        setApplicant(null);
      }
      setLoading(false);
    };
    fetchApplicant();
  }, [applicantUserId, jobId]);

  // --- Accept Handler ---
  const handleAccept = async () => {
    setProcessing(true);
    try {
      const { response, error } = await apiHelper(
        "PUT",
        `job/${applicant?.id}/accept-reject?status=accept`
      );
      if (response && response.data.status === true) {
        toast.success("Applicant accepted successfully!");
        setApplicant((prev) => ({ ...prev, status: "accepted" }));
        setIsAcceptModalOpen(false);
        router.push("/dashboard");
      } else {
        toast.error(error || "Failed to accept applicant.");
      }
    } catch (err) {
      toast.error("An error occurred while accepting applicant.");
    }
    setProcessing(false);
    setIsAcceptModalOpen(false);
  };

  // --- Reject Handler ---
  const handleReject = async () => {
    setProcessing(true);
    try {
      const { response, error } = await apiHelper(
        "PUT",
        `job/${applicant?.id}/accept-reject?status=reject`
      );
      if (response && response.data.status === true) {
        toast.success("Applicant rejected successfully!");
        setApplicant((prev) => ({ ...prev, status: "rejected" }));
        setIsRejectModalOpen(false);
        router.push("/dashboard");
      } else {
        toast.error(error || "Failed to reject applicant.");
      }
    } catch (err) {
      toast.error("An error occurred while rejecting applicant.");
    }
    setProcessing(false);
    setIsRejectModalOpen(false);
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-12 text-center text-lg font-Jost text-gray-700">
          Loading applicant details...
        </div>
      </Layout>
    );
  }

  if (!applicant) {
    return (
      <Layout>
        <div className="p-12 text-center text-lg font-Jost text-red-500">
          Could not find applicant data.
          <br />
          <GlobalBtn
            text="Back"
            className="mt-6"
            onClick={() => window.history.back()}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-lg">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <Image
            src={getImageUrl(applicant?.user?.profile_image)}
            alt={applicant?.user?.first_name || "Applicant"}
            width={80}
            height={80}
            className="rounded-full w-24 h-24 object-cover"
          />
          <div>
            <h2 className="text-xl font-Jost font-semibold text-[#000]">
              {applicant?.user?.first_name || "N/A"}
            </h2>
            <p className="font-Inter text-sm text-black">
              <b>Email:</b> {applicant?.email}
              <br />
              <b>Phone:</b> {applicant?.phone_number}
              <br />
              <b>Status:</b>{" "}
              <span
                className={
                  applicant?.status === "accepted"
                    ? "text-green-600"
                    : applicant?.status === "rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                }
              >
                {applicant?.status}
              </span>
            </p>
            {applicant?.resume && (
              <a
                href={applicant.resume}
                target="_blank"
                className="text-[#FF5600] underline block mt-2 text-blue"
              >
                View Resume
              </a>
            )}
            {/* Render hobbies */}
            {applicant?.user?.hobbies && applicant.user.hobbies.length > 0 && (
              <div className="mt-2 text-black">
                <b>Hobbies:</b>{" "}
                {applicant.user.hobbies.map((h) => h.tag).join(", ")}
              </div>
            )}
            {/* Render interests */}
            {applicant?.user?.interests &&
              applicant.user.interests.length > 0 && (
                <div className="mt-2 text-black">
                  <b>Interests:</b>{" "}
                  {applicant.user.interests.map((i) => i.title).join(", ")}
                </div>
              )}
            <div className="flex gap-2 mt-4">
              <GlobalBtn
                text="Accept"
                textColor="white"
                className="font-Jost font-medium"
                onClick={() => setIsAcceptModalOpen(true)}
                disabled={processing || applicant?.status === "accepted"}
              />
              <GlobalBtn
                text="Reject"
                textColor="#FF5600"
                bgColor="transparent"
                className="font-Jost font-medium border border-[#FF5600]"
                onClick={() => setIsRejectModalOpen(true)}
                disabled={processing || applicant?.status === "rejected"}
              />
            </div>
          </div>
        </div>

        {/* --- Accept Confirmation Modal --- */}
        <ConfirmationModal
          isOpen={isAcceptModalOpen}
          onClose={() => setIsAcceptModalOpen(false)}
          title="Confirm Accept"
          message="Are you sure you want to accept this applicant?"
          onPrimaryClick={handleAccept}
          onSecondaryClick={() => setIsAcceptModalOpen(false)}
          icon={<IoClose size={30} className="text-white" />}
        />

        {/* --- Reject Confirmation Modal --- */}
        <ConfirmationModal
          isOpen={isRejectModalOpen}
          onClose={() => setIsRejectModalOpen(false)}
          title="Confirm Reject"
          message="Are you sure you want to reject this applicant?"
          onPrimaryClick={handleReject}
          onSecondaryClick={() => setIsRejectModalOpen(false)}
          icon={<IoClose size={30} className="text-white" />}
        />
      </div>
    </Layout>
  );
};

export default ProfileDetails;
