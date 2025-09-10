"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setLogout } from "@/redux/slices/userSlice";
import {
  FaHome,
  FaUser,
  FaHistory,
  FaSignOutAlt,
  FaCogs,
  FaCheckCircle,
} from "react-icons/fa";
import { LuSiren } from "react-icons/lu";
import { RiUserLine } from "react-icons/ri";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import Image from "next/image";
import ConfirmationModal from "@/components/ConfirmationModal";
import { MdDeleteOutline } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";

const Sidebar = ({
  isOpen,
  toggleSidebar,
}: {
  isOpen: boolean;
  toggleSidebar: () => void;
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isAddAccModalOpen, setIsAddAccModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    console.log("open", isOpen);
  }, [isOpen]);

  const dispatch = useDispatch();
  const router = useRouter();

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
        }, 2000);
      } else {
        toast.error(error?.response?.data?.message || "Failed to logout");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  const menuItems = [
    {
      name: "Home",
      href: "/dashboard",
      icon: (
        <Image
          src={require("../../public/images/Homeicon.png")}
          className="sidebar-img w-[29px] h-[28px]"
          alt="Home-Icon"
        />
      ),
    },
    {
      name: "Chat",
      href: "/chat",
      icon: (
        <Image
          src={require("../../public/images/chaticon.png")}
          alt="Chat-icon"
        />
      ),
    },
    {
      name: "Profile",
      href: "/profile",
      icon: (
        <Image
          src={require("../../public/images/profileicon.png")}
          alt="profile-Icon"
        />
      ),
    },
    {
      name: "Settings",
      href: "/notification-settings",
      icon: (
        <Image
          src={require("../../public/images/settingsicon.png")}
          alt="settings-Icon"
        />
      ),
    },
    {
      name: "Terms & Conditions",
      href: "/terms-and-conditions",
      icon: (
        <Image
          src={require("../../public/images/termsicon.png")}
          alt="Terms-Icon"
        />
      ),
    },
    {
      name: "Privacy & Policy",
      href: "/privacy-policy",
      icon: (
        <Image
          src={require("../../public/images/privacyicon.png")}
          alt="Privacy-Icon"
        />
      ),
    },
  ];

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md shadow-md items-center"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? (
          <IoMdClose color="white" size={24} />
        ) : (
          <IoMdMenu color="white" size={24} />
        )}
      </button>
      <div
        className={`fixed lg:relative top-0 left-0 h-full bg-[#0B192C] text-white flex flex-col transition-all duration-300 shadow-lg sidebar-main 
                    ${
                      isMobileOpen
                        ? "w-64"
                        : isCollapsed
                        ? "w-20"
                        : "min-w-[85%] md:min-w-[200px]"
                    } 
                    ${isOpen ? "block" : "hidden "}
                `}
      >
        <div className="p-4 flex justify-center pt-8 mb-8 bg-[#0B192C]">
          <Image
            src="/images/nilac-logo.png"
            className="m-5 mb-8"
            alt="Nilac Logo"
            width={isCollapsed ? 40 : 200}
            height={40}
          />
        </div>
        <nav className="flex-1 overflow-y-auto">
          <ul className="space-y-2 mt-5">
            {menuItems.map(({ name, href, icon }) => (
              <li key={name}>
                <Link
                  href={href}
                  className={`flex items-center gap-3 p-3 font-Inter tabs mr-8 transition-all duration-300 
                                        ${
                                          pathname === href
                                            ? "bg-white text-[#FF5600] active-tab "
                                            : "hover:bg-white/20 "
                                        }`}
                >
                  <span className="text-xl">{icon}</span>
                  {!isCollapsed && <span className="font-Inter">{name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="pe-4 sm:pb-20 pb-5">
          <button
            className={
              'flex items-center gap-3 w-full p-3 bg-white tabs text-black mr-8 rounded-lg hover:text-white transition  ${pathname === href ? "bg-white text-black active-tab " : "hover:bg-white/20 "}'
            }
            onClick={() => setIsAddAccModalOpen(true)}
          >
            <FaSignOutAlt className="text-xl text-[#FF5600]" />
            {!isCollapsed && <span className="text-[#FF5600]">Logout</span>}
          </button>
        </div>
      </div>
      <ConfirmationModal
        isOpen={isAddAccModalOpen}
        onClose={() => setIsAddAccModalOpen(false)}
        title="Logout"
        message="Are you sure you wants to Logout?"
        onPrimaryClick={handleLogout}
        onSecondaryClick={() => setIsAddAccModalOpen(false)}
        icon={<IoLogOut size={60} className="text-white" />}
      />
    </>
  );
};

export default Sidebar;
