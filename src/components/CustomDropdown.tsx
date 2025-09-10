import { useState, ReactNode } from "react";

interface DropdownOption {
  value: string | number;
  label: string;
}

interface DropdownProps {
  label: string;
  value: string | number;
  onChange: (value: string | number) => void;
  options: DropdownOption[];
  icon?: ReactNode;
  error?: string;
  placeholder?: string;
  className?: string;
}

const CustomDropdown: React.FC<DropdownProps> = ({
  label,
  value,
  onChange,
  options,
  icon,
  error,
  className = "", 
}) => {
  const [focused, setFocused] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleFocus = () => {
    setFocused(true);
    setIsOpen(true);
  };

  const handleBlur = () => {
    setTimeout(() => {
      setIsOpen(false);
      setFocused(value !== "" && value !== null && value !== undefined);
    }, 150); 
  };

  const handleSelect = (selectedValue: string | number) => {
    onChange(selectedValue);
    setIsOpen(false);
    setFocused(true);
  };

  const selectedOption = options.find((option) => option.value === value);
  const displayValue = selectedOption ? selectedOption.label : "";

  return (
    <div className={`relative mb-4 w-full ${className}`}>
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-Jost text-[14px] z-10">
          {icon}
        </div>
      )}

      <div className="selectfield" onClick={() => setIsOpen(!isOpen)}>
        <div
          className={`w-full h-full flex titleC items-center ${
            icon ? "pl-10 pr-12" : "px-4"
          } text-white font-Jost text-[16px] cursor-pointer`}
          onFocus={handleFocus}
          onBlur={handleBlur}
          tabIndex={0}
        >
          <span className={`${!displayValue ? "text-gray-400" : "text-white"}`}>
            {displayValue}
          </span>
        </div>

        <div className=" absolute right-4 top-1/2 -translate-y-1/2 text-orange-500 font-Jost text-[14px] pointer-events-none transition-transform duration-200">
          <span className={`transform ${isOpen ? "rotate-180" : "rotate-0"}`}>
            ▼
          </span>
        </div>

        <label
          className={`absolute ${
            icon ? "left-10" : "left-4"
          } top-1/2 -translate-y-1/2 text-gray-400 transition-all pointer-events-none font-Jost bg-[#0D1B2A] px-1
            ${
              focused || displayValue
                ? "top-3 left-6 text-sm text-orange-500"
                : "text-[#fff]"
            }`}
        >
          {label}
        </label>
      </div>

      {isOpen && (
        <div className="absolute options top-full left-0 right-0 mt-1 bg-[#0D1B2A] border border-[#FF5600] rounded-lg text-center shadow-lg z-50 max-h-48 overflow-y-auto">
          {options.map((option) => (
            <div
              key={option.value}
              className="px-4 py-3 text-white font-Jost text-[16px] text-center hover:bg-[#FF5600] hover:text-white cursor-pointer transition-colors first:rounded-t-lg last:rounded-b-lg"
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default CustomDropdown;
