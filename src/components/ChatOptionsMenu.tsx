import { useState } from "react";
import { Menu, MenuItem, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ReportIcon from "@mui/icons-material/Report";
import BlockIcon from "@mui/icons-material/Block";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import { IoClose } from "react-icons/io5";
import ConfirmationModal from "./ConfirmationModal";
import ReportModal from "./ReportModal";
import Modal from "./Modal";
import { toast } from "react-toastify";
import { apiHelper } from "@/services";

interface Props {
  userId: number;
  onBlockToggle?: (blocked: boolean) => void;
}

const ChatOptionsMenu = ({ userId, onBlockToggle }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const open = Boolean(anchorEl);

  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [isUnblockModalOpen, setIsUnblockModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleBlockToggle = async () => {
    const token = localStorage.getItem("token");
    try {
      const { response, error } = await apiHelper(
        "POST",
        "profile/block-toggle",
        { Authorization: `Bearer ${token}` },
        { user_id: userId }
      );

      if (response?.data?.status) {
        const blockedNow = response.data.blocked === 1;
        setIsBlocked(blockedNow);
        toast.success(
          response.data.message ||
            (blockedNow ? "User blocked" : "User unblocked")
        );
        if (onBlockToggle) onBlockToggle(blockedNow);
      } else {
        toast.error(
          response?.data?.message || error || "Failed to toggle block."
        );
      }
    } catch (err) {
      toast.error("Something went wrong while toggling block.");
    }
  };

  return (
    <div>
      <IconButton onClick={handleClick} className="text-gray-500">
        <MoreVertIcon className="threeDots"/>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            backgroundColor: "black",
            color: "white",
            borderRadius: "8px",
            padding: "8px",
          },
        }}
      >
        <div className="bg-black p-2 rounded-lg">
          <MenuItem
            onClick={() => {
              setIsReportModalOpen(true);
              handleClose();
            }}
            className="text-white font-Inter hover:bg-gray-800"
          >
            <ReportIcon className="text-orange-500 mr-2" />
            Report
          </MenuItem>

          {!isBlocked ? (
            <MenuItem
              onClick={() => {
                setIsBlockModalOpen(true);
                handleClose();
              }}
              className="text-white font-Inter hover:bg-gray-800"
            >
              <BlockIcon className="text-orange-500 mr-2" />
              Block
            </MenuItem>
          ) : (
            <MenuItem
              onClick={() => {
                setIsUnblockModalOpen(true);
                handleClose();
              }}
              className="text-white font-Inter hover:bg-gray-800"
            >
              <PersonOffIcon className="text-orange-500 mr-2" />
              Unblock
            </MenuItem>
          )}
        </div>
      </Menu>

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmit={async (reason, details) => {
          const token = localStorage.getItem("token");
          try {
            const { response, error } = await apiHelper(
              "POST",
              "profile/report",
              { Authorization: `Bearer ${token}` },
              {
                user_id: userId,
                reason: `${reason}${details ? ` - ${details}` : ""}`,
              }
            );
            if (response?.data?.status) {
              toast.success(response.data.message || "Reported successfully.");
              setIsSuccessModalOpen(true);
            } else {
              toast.error(
                response?.data?.message || error || "Failed to report user."
              );
            }
          } catch (err) {
            toast.error("Something went wrong while reporting.");
          } finally {
            setIsReportModalOpen(false);
          }
        }}
      />

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        title="Successfully"
        message="Thank you! Your report has been submitted to the admin."
      />

      {/* Block Confirmation */}
      <ConfirmationModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        title="Block"
        message="Are you sure you want to block this user?"
        onPrimaryClick={async () => {
          await handleBlockToggle();
          setIsBlockModalOpen(false);
        }}
        onSecondaryClick={() => setIsBlockModalOpen(false)}
        icon={
          <img
            src="/images/blockuser.png" 
            alt="Block"
            className="w-15 h-15"
          />
        }
      />

      {/* Unblock Confirmation */}
      <ConfirmationModal
        isOpen={isUnblockModalOpen}
        onClose={() => setIsUnblockModalOpen(false)}
        title="Unblock User"
        message="Are you sure you want to unblock this user?"
        onPrimaryClick={async () => {
          await handleBlockToggle();
          setIsUnblockModalOpen(false);
        }}
        onSecondaryClick={() => setIsUnblockModalOpen(false)}
        icon={<IoClose size={30} className="text-white" />}
      />
    </div>
  );
};

export default ChatOptionsMenu;
