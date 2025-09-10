import { useState, ReactNode } from "react";

interface TextFieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  icon: ReactNode;
  error?: string;
}

const TextField: React.FC<TextFieldProps> = ({
  label,
  type = "text",
  value,
  onChange,
  icon,
  error,
}) => {
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
  };

  const handleBlur = () => {
    setFocused(value.length > 0); // Keep label floated if there is text
  };

  return (
    <div className="relative mb-4 w-full">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-Jost text-[14px] padding-2">
        {icon}
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="w-full pl-10 pr-4 h-[65px] text-white bg-transparent border-[2px] border-[#fff] rounded-full outline-none focus:border-orange-500 transition-all peer font-Jost text-[16px]"
      />
      <label
        className={`absolute left-10 top-1/2 -translate-y-1/2 text-gray-400 transition-all padding-top-2  pointer-events-none font-Jost
          ${focused || value ? "top-3 left-10 text-sm text-orange-500" : "text-[#fff]"}`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default TextField;
