"use client";
import { useState, useEffect } from "react";
import { Card, Chip, Menu, MenuItem, IconButton } from "@mui/material";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Link from "next/link";
import Image from "next/image";
import Layout from "@/components/Layout";
import GlobalBtn from "@/components/GlobalBtn";
import { apiHelper } from "@/services";
import { images } from "../../../public/images";
import ConfirmationModal from "@/components/ConfirmationModal";
import { useSearchParams } from "next/navigation";

const JobListings = () => {
  const [jobData, setJobData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);

  // Dropdown menu
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);

  // Delete modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [jobIdToDelete, setJobIdToDelete] = useState<number | null>(null);
  const searchQuery = useSelector((state: any) => state.search.query);

  const token = useSelector((state: any) => state.user.token);

  useEffect(() => {
    if (!token) {
      toast.error("Authentication session has expired. Please log in again.");
      router.push("/auth/login");
      return;
    }

    const fetchJobData = async () => {
      setLoading(true);
      try {
        const { response, error } = await apiHelper("GET", "job/my-jobs");
        const jobsArray = response?.data?.response?.data;
        if (error || !response) {
          toast.error(`Failed to fetch jobs: ${error || "Unknown API error"}`);
          return;
        }
        if (Array.isArray(jobsArray)) {
          setJobData(jobsArray);
          setFilteredJobs(jobsArray);
        } else {
          toast.error("Received an invalid format for job data.");
          setJobData([]);
        }
      } catch (err) {
        toast.error("A critical error occurred while fetching job listings.");
        console.error("Fetch Job Listings Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobData();
  }, [token, router]);

  // Handle menu open
  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
    jobId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedJobId(jobId);
  };

  // Handle menu close
  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedJobId(null);
  };

  // Handle Edit
  const handleEditPost = () => {
    if (selectedJobId) {
      router.push(`/edit-post?id=${selectedJobId}`);
    }
    handleMenuClose();
  };

  // Prepare to show delete confirmation modal
  const handleOpenDeleteModal = (jobId: number) => {
    setJobIdToDelete(jobId);
    setIsDeleteModalOpen(true);
    handleMenuClose();
  };

  // Confirmed Delete Handler
  const handleDelete = async () => {
    if (!jobIdToDelete) return;
    try {
      const { response, error } = await apiHelper(
        "DELETE",
        `job/${jobIdToDelete}/delete`
      );
      if (error || !response) {
        toast.error(`Failed to delete job: ${error || "Unknown error"}`);
        return;
      }
      if (response.data?.status) {
        toast.success(response.data?.message || "Job deleted successfully.");
        setJobData((prev) => prev.filter((job) => job.id !== jobIdToDelete));
      } else {
        toast.error("Failed to delete job.");
      }
    } catch (err) {
      toast.error("A critical error occurred while deleting the job.");
    } finally {
      setIsDeleteModalOpen(false);
      setJobIdToDelete(null);
    }
  };
  const handleSearch = (query: string) => {
    if (!query) {
      setFilteredJobs(jobData); // reset if search is empty
    } else {
      const lowerQuery = query.toLowerCase();
      const filtered = jobData.filter(
        (job) =>
          job.position?.toLowerCase().includes(lowerQuery) ||
          job.description?.toLowerCase().includes(lowerQuery) ||
          job.location?.toLowerCase().includes(lowerQuery)
      );
      setFilteredJobs(filtered);
    }
  };

  useEffect(() => {
    handleSearch(searchQuery);
  }, [searchQuery, jobData]);
  return (
    <Layout>
      <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
        <div className="flex flex-wrap items-center justify-between mb-4 md:mb-6 gap-2">
          <h1 className="text-xl md:text-4xl font-Jost font-medium text-[#000]">
            My Job Listings
          </h1>
          <GlobalBtn
            text="Add Post"
            className="font-Jost font-medium"
            textColor="white"
            onClick={() => router.push("/add-post")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading ? (
            <p className="col-span-full text-center font-semibold">
              Loading job listings...
            </p>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <Card key={job.id} className="p-4 shadow-md relative">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-[35px] h-[35px] rounded-[50%] bg-[#FF5600] flex items-center justify-center">
                    <Image
                      src={images.homeCardIcon}
                      alt="home icon"
                      className="h-[20px] w-auto"
                    />
                  </div>
                  <h5 className="text-sm md:text-base font-Inter font-bold text-orange-600 flex-grow truncate">
                    {job.position}
                  </h5>
                  <span className="text-xs md:text-sm font-bold whitespace-nowrap">
                    {job.pay_range}
                  </span>
                  <IconButton
                    onClick={(e) => handleMenuOpen(e, job.id)}
                    size="small"
                  >
                    <BsThreeDotsVertical />
                  </IconButton>
                </div>
                <Link href={`/details-dashboard?id=${job.id}`} passHref>
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h2 className="text-sm md:text-base font-Inter font-regular">
                        {job.campaign_type}
                      </h2>
                      <p className="text-gray-600 text-xs md:text-sm font-Inter font-regular text-start">
                        {job.location}
                      </p>
                      <Chip
                        label={job.job_type || "N/A"}
                        style={{ backgroundColor: "#FF5600", color: "white" }}
                      />
                    </div>
                    <p className="text-xs md:text-sm font-Inter font-regular line-clamp-2">
                      {job.description}
                    </p>
                  </div>
                </Link>

                {/* Dropdown Menu (per card) */}
                <Menu
                  anchorEl={anchorEl}
                  open={selectedJobId === job.id && Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  sx={{
                    "& .MuiPaper-root": {
                      backgroundColor: "#000",
                      color: "#fff",
                    },
                    "& .MuiMenuItem-root:hover": {
                      backgroundColor: "#333",
                    },
                  }}
                >
                  <MenuItem onClick={handleEditPost}>
                    <span className="flex items-center gap-3 font-Inter">
                      <Image
                        src="/images/edit-vector.png"
                        alt="Edit"
                        width={20}
                        height={20}
                      />
                      Edit Post
                    </span>
                  </MenuItem>
                  <MenuItem onClick={() => handleOpenDeleteModal(job.id)}>
                    <span className="flex items-center gap-3 font-Inter">
                      <Image
                        src="/images/delete-vector.png"
                        alt="Delete"
                        width={20}
                        height={20}
                      />
                      Delete Post
                    </span>
                  </MenuItem>
                </Menu>
              </Card>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              {searchQuery
                ? "No job listings match your search."
                : "No job listings found. Click 'Add Post' to get started."}
            </p>
          )}
        </div>
      </div>

      {/* Confirmation Modal for Delete */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Job"
        message="Are you sure you want to delete this job?"
        onPrimaryClick={handleDelete}
        onSecondaryClick={() => setIsDeleteModalOpen(false)}
        icon={
          <Image
            src="/images/delete-vector.png"
            alt="Delete"
            width={30}
            height={30}
          />
        }
      />
    </Layout>
  );
};

export default JobListings;
