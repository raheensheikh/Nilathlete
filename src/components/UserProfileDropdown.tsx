"use client";
import { useState } from "react";
import { Avatar, Menu, MenuItem, IconButton } from "@mui/material";
import { FaCog, FaSignOutAlt } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setLogout } from "@/redux/slices/userSlice";
import ConfirmationModal from "@/components/ConfirmationModal";
import { IoLogOut } from "react-icons/io5";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";

const UserProfileDropdown = ({ userProfile }: { userProfile: any }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const router = useRouter();

  const profileImage =
    userProfile?.profile_image && typeof userProfile.profile_image === "string"
      ? userProfile.profile_image
      : "/images/user-pfp.png";
  const fullName =
    userProfile?.first_name || userProfile?.last_name
      ? `${userProfile?.first_name || ""} ${
          userProfile?.last_name || ""
        }`.trim()
      : "User";

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = async () => {
    try {
      const { response, error } = await apiHelper(
        "POST",
        "profile/logout",
        {},
        null
      );
      if (response) {
        toast.success(response);
        dispatch(setLogout());
        setTimeout(() => {
          router.push("/auth/login");
        }, 1000);
      } else {
        toast.error(error?.response?.data?.message || "Failed to logout");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  return (
    <div>
      <button
        onClick={handleMenuOpen}
        className="flex items-center bg-[#0F1F3C] text-white px-2 md:px-4 py-2 rounded-full transition hover:bg-[#1B2C50]"
      >
        {userProfile?.profile_image ? (
          <Avatar
            src={profileImage}
            alt={fullName}
            className="w-10 h-10 border-2 border-orange-500"
          />
        ) : (
          <FontAwesomeIcon
            icon={faUserCircle}
            className="w-10 h-10 border-2 border-orange-500 rounded-full text-gray-400"
          />
        )}

        <div className="flex items-center justify-center gap-5">
          <span className="ml-2 font-semibold font-Jost hidden md:block">
            {fullName}
          </span>
          <Image
            src={require("../../public/images/arrowDown.png")}
            alt="arrow"
            className="w-[14px] h-[14px] object-contain hidden md:flex"
          />
        </div>
      </button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        className="mt-2 bg dropdown"
      >
        <div className="bg-black">
          <div className="bg-[#0F1F3C] text-white rounded-lg shadow-lg w-48">
            <MenuItem
              onClick={handleMenuClose}
              className="flex items-center gap-2 px-4 py-3 hover:bg-[#1B2C50]"
            >
              <Link
                href="/notification-settings"
                className="flex items-center gap-2 w-full"
              >
                <FaCog className="text-orange-400" /> Settings
              </Link>
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                setLogoutModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-3 hover:bg-[#1B2C50]"
            >
              <FaSignOutAlt  className="text-orange-400" /> Logout
            </MenuItem>
          </div>
        </div>
      </Menu>
      <ConfirmationModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        title="Logout"
        message="Are you sure you want to Logout?"
        onPrimaryClick={handleLogout}
        onSecondaryClick={() => setLogoutModalOpen(false)}
        icon={<IoLogOut size={60} className="text-white" />}
      />
    </div>
  );
};

export default UserProfileDropdown;
