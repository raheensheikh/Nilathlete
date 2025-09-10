import { IoClose } from "react-icons/io5";
import React from "react";
import { toast } from "react-toastify";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  icon?: React.ReactNode;
  showDeleteReason?: boolean;
  deleteReason?: string;
  setDeleteReason?: (val: string) => void;
  loading?: boolean;
}

const ConfirmationModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = "Successfully",
  message = "Resume Submitted Successfully",
  onPrimaryClick,
  onSecondaryClick,
  icon,
  showDeleteReason = false,
  deleteReason = "",
  setDeleteReason,
  loading = false,
}) => {
  if (!isOpen) return null;

  const handlePrimaryClick = () => {
    if (showDeleteReason && !deleteReason.trim()) {
      toast.warning("Please provide a reason before proceeding.");
      return;
    }
    onPrimaryClick?.();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white sm:w-96 w-80 rounded-lg shadow-lg border-2 border-[#FF5600]">
        {/* Header */}
        <div className="bg-[#0B192C] text-white font-bold p-4 flex justify-between items-center rounded-t-lg">
          <span className="text-center w-full text-2xl font-Jost font-bold">
            {title}
          </span>
          <IoClose className="cursor-pointer" onClick={onClose} size={20} />
        </div>

        {/* Body */}
        <div className="p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-32 h-32 flex items-center justify-center rounded-full bg-[#FF5600] shadow-lg">
              {icon}
            </div>
          </div>

          <p className="text-black text-lg font-medium font-Jost">{message}</p>
          {showDeleteReason && setDeleteReason && (
            <div className="mt-4">
              <p className="text-sm text-gray-600">
                Please provide a reason for deleting your account:
              </p>
              <textarea
                className="w-full mt-2 p-2 border border-gray-300 rounded"
                placeholder="Please provide a reason..."
                value={deleteReason}
                onChange={(e) => setDeleteReason(e.target.value.slice(0, 275))}
                rows={3}
              />
            </div>
          )}
          {/* Buttons */}
          <div className="mt-6 flex justify-center gap-4">
            <button
              className={`w-32 px-6 py-2 rounded-full font-Jost font-medium shadow-lg bg-[#FF5600] text-white transition-all duration-300 hover:bg-[#e04d00] ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handlePrimaryClick}
              disabled={loading}
            >
              {loading ? "Processing..." : "Yes"}
            </button>

            <button
              className="w-32 px-6 py-2 rounded-full font-Jost font-medium shadow-lg border-2 border-[#FF5600] text-[#FF5600] transition-all duration-300 hover:bg-[#FF5600] hover:text-white"
              onClick={onSecondaryClick || onClose}
            >
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
