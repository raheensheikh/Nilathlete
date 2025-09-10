import React from "react";
import { IoClose } from "react-icons/io5";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  buttonText?: string;
  icon?: React.ReactNode;
  headerBgColor?: string;
  textColor?: string;
  buttonBgColor?: string;
  buttonHoverColor?: string;
  onClick?: any
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = "Congratulations",
  message = "Profile has been created successfully",
  buttonText = "Continue",
  icon,
  headerBgColor = "bg-[#002244]",
  textColor = "text-black",
  buttonBgColor = "bg-[#FF5600]",
  buttonHoverColor = "hover:bg-[#e04d00]",
  onClick
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-96 rounded-lg shadow-xl border-2 border-[#FF5600]">
        <div className={`${headerBgColor} text-white font-bold p-4 flex justify-between items-center rounded-t-lg`}>
          <span className="text-center w-full text-2xl font-Jost font-bold">{title}</span>
          <IoClose className="cursor-pointer" onClick={onClose} size={20} />
        </div>

        <div className="p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#FF5600]">
              {icon || <span className="text-white text-4xl">
                <img src="../images/checkIcon.png" alt="check" />
              </span>}
            </div>
          </div>
          <p className={`${textColor} font-Jost text-lg w-80`}>{message}</p>

          <button
            className={`mt-6 w-full ${buttonBgColor} text-white font-Jost font-medium py-3 rounded-full shadow-lg hover:bg-[#FF5600] hover:text-white ${buttonHoverColor}`}
            onClick={() => {
              if (onClick) onClick();
              if (onClose) onClose();
            }}
          >
            {buttonText}
          </button>

        </div>
      </div>
    </div>
  );
};

export default Modal;
