import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  bgColor?: string;
  hoverColor?: string;
  textColor?: string;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  text,
  bgColor = "bg-[#FF5600]",
  hoverColor = "hover:bg-[#e04d00]",
  textColor = "text-white",
  fullWidth = false,
  className = "",
  ...props
}) => {
  return (
    <button
    style={{ color: textColor }}
    className={`px-6 py-3 rounded-full font-Jost font-medium mt-4 transition-all duration-300 shadow-lg global-btn text-white ${bgColor} ${hoverColor} ${fullWidth ? "w-full" : ""} ${className}`}
    {...props}
  >
    {text}
  </button>
  
  );
};

export default Button;
