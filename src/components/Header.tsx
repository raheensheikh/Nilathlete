"use client";
import { useEffect, useState } from "react";
import { AppBar, Toolbar, IconButton, InputBase } from "@mui/material";
import Image from "next/image";
import NotificationModal from "@/components/NotificationModal";
import UserProfileDropdown from "./UserProfileDropdown";
import { useRouter } from "next/navigation";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "@/redux/slices/searchSlice";


interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, isSidebarOpen }) => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [searchValue, setSearchValue] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("userProfile");
    if (stored) {
      setUserProfile(JSON.parse(stored));
    }
  }, []);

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

  const submitSearch = () => {
    const query = searchValue.trim();
    dispatch(setSearchQuery(query));
    router.push("/dashboard");
  };

  return (
    <AppBar
      position="sticky"
      className="bg-[#FF5600] shadow-md px-0 md:px-6 py-4 z-40"
      style={{ backgroundColor: "#FF5600" }}
    >
      <Toolbar className="flex justify-between">
        <div className="flex items-center gap-2 md:gap-4">
          <IconButton onClick={toggleSidebar} className="text-white">
            {isSidebarOpen ? (
             <CloseIcon className="w-[26px] h-[23px] text-white" />

            ) : (
              <Image
                src={require("../../public/images/hamburger.png")}
                alt="menu"
                className="w-[26px] h-[23px]"
              />
            )}
          </IconButton>
          <h1 className="text-lg md:text-2xl font-medium text-gray-100 font-JostItalic textShadow flex items-center gap-2">
            Welcome, {fullName}
            {/* <Image
              src={profileImage}
              alt="Profile"
              width={32}
              height={32}
              className="rounded-full border-2 border-white ml-2"
            /> */}
          </h1>
        </div>

        <div className="flex items-center sm:gap-5 gap-4">
          <div className="hidden md:flex items-center bg-white px-2 py-2 rounded-full w-80">
            <Image
              src={require("../../public/images/searchIcon.png")}
              alt="search"
              className="w-[23px] h-[23px] object-contain"
            />
            <InputBase
              placeholder="Search"
              className="ml-2 w-full focus:outline-none text-[18px] font-Jost font-regular"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  submitSearch();
                }
              }}
            />
          </div>
          <button
            className="text-white bg-white p-2 rounded-[50%] noti-btn"
            onClick={() => setIsNotificationOpen(true)}
          >
            <Image
              src={require("../../public/images/bellIcon.png")}
              alt="bell"
              className="object-contain min-w-[23px] max-w-[24px] min-h-[23px]"
            />
          </button>
          {/* Pass userProfile to UserProfileDropdown as a prop */}
          <UserProfileDropdown userProfile={userProfile} />
        </div>
      </Toolbar>
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />
    </AppBar>
  );
};

export default Header;
