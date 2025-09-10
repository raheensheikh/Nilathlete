"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { IoClose } from "react-icons/io5";
import {
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Checkbox,
} from "@mui/material";
import GlobalBtn from "./GlobalBtn";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (reason: string, details: string) => void;
}
const reasons = [
  "Spam or Scam",
  "Hate Speech",
  "Violence or Harmful Behavior",
  "Abusive or Harmful",
  "Sexually Explicit Content",
  "Others",
];
const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [details, setDetails] = useState("");

  const handleReasonClick = (reason: string) => {
    setSelectedReasons((prev) =>
      prev.includes(reason)
        ? prev.filter((r) => r !== reason)
        : [...prev, reason]
    );
  };

  const handleSubmit = () => {
    if (selectedReasons.length === 0) {
      toast.error("Please select one reason.");
      return;
    }
    onSubmit(selectedReasons.join(", "), details);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-96 rounded-lg shadow-lg border-2 mt-20 border-[#FF5600]">
        <div className="bg-[#0B192C] text-white font-bold p-4 flex justify-between items-center rounded-t-lg">
          <span className="text-center w-full font-Jost font-bold text-2xl">
            Report User
          </span>
          <IoClose className="cursor-pointer" onClick={onClose} size={20} />
        </div>

        <div className="p-3 text-center">
          <p className="text-black font-Jost text-lg mb-4">
            Help us understand the problem. What is going on with this user?
          </p>

          <RadioGroup className="space-y-0 flex flex-col items-start font-Jost">
            {reasons.map((reason) => (
              <FormControlLabel
                key={reason}
                control={
                  <Radio
                    checked={selectedReasons.includes(reason)}
                    onClick={() => handleReasonClick(reason)}
                    sx={{
                      color: selectedReasons.includes(reason)
                        ? "#FF5600"
                        : "black",
                      "&.Mui-checked": { color: "#FF5600" },
                      "& .MuiSvgIcon-root": {
                        width: "18px",
                        height: "18px",
                      },
                    }}
                  />
                }
                label={reason}
                className={`text-lg  font-Jost ${
                  selectedReasons.includes(reason)
                    ? "text-black font-Jost font-bold"
                    : "text-black"
                }`}
              />
            ))}
          </RadioGroup>
          <TextField
            multiline
            rows={2}
            fullWidth
            variant="outlined"
            placeholder="Why do you want to report?"
            className="mt-4 font-Jost border-2 border-[#FF5600]"
            value={details}
            onChange={(e) => setDetails(e.target.value.slice(0, 275))} 
            sx={{
              backgroundColor: "#F3F4F6",
              borderRadius: "8px",
              borderColor: "#FF5600",
              input: { color: "black" },
              "& .MuiOutlinedInput-root": {
                "& fieldset": { borderColor: "#FF5600" },
                "&:hover fieldset": { borderColor: "#FF5600" },
                "&.Mui-focused fieldset": { borderColor: "#FF5600" },
              },
            }}
          />
        </div>
        <div className="flex justify-center mt-0 mb-2 px-2">
          <GlobalBtn
            text="Continue"
            fullWidth
            textColor="white"
            onClick={handleSubmit}
            hoverColor=""
            className="mt-0"
          />
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
