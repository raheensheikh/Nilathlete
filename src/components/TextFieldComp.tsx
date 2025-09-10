// import { useState, ReactNode } from "react";

// interface TextFieldProps {
//   label: string;
//   type?: string;
//   value: string;
//   onChange: (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => void;
//   icon: ReactNode;
//   error?: string;
//   disabled?: boolean;
// }

// const TextField: React.FC<TextFieldProps> = ({
//   label,
//   type = "text",
//   value,
//   onChange,
//   icon,
//   error,
//   disabled,
// }) => {
//   const [focused, setFocused] = useState(false);

//   const handleFocus = () => {
//     setFocused(true);
//   };

//   const handleBlur = () => {
//     setFocused(value.length > 0); // Keep label floated if there is text
//   };

//   return (
//     <div className="relative mb-4 w-full">
//       <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-Jost text-[14px] padding-2">
//         {icon}
//       </div>
//       <input
//         type={type}
//         value={value}
//         onChange={onChange}
//         onFocus={handleFocus}
//         onBlur={handleBlur}
//         readOnly={disabled}
//         className="w-full pl-8 pr-4 h-[65px] text-white bg-transparent border-[2px] border-[#fff] pt-4 rounded-full outline-none focus:border-orange-500 transition-all peer font-Jost text-[16px]"
//       />
//       <label
//         className={`absolute left-8 top-4 -translate-y-1/2 text-gray-400 transition-all padding-top-2  pointer-events-none font-Jost
//           ${
//             focused || value
//               ? "top-4 left-10 text-sm text-orange-500"
//               : "text-[#fff]"
//           }`}
//       >
//         {label}
//       </label>
//       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//     </div>
//   );
// };

// export default TextField;
import { useState, ReactNode } from "react";

interface TextFieldProps {
  label: string;
  type?: string;
  value: string;
  name: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  icon?: ReactNode;
  error?: string;
  disabled?: boolean;
  textarea?: boolean;
  style?: React.CSSProperties;
}

const TextFieldComp: React.FC<TextFieldProps> = ({
  label,
  type = "text",
  value,
  name,
  onChange,
  icon,
  error,
  disabled,
  textarea = false,
  style,
}) => {
  const [focused, setFocused] = useState(false);

  const handleFocus = () => setFocused(true);
  const handleBlur = () => setFocused(false);

  const commonProps = {
    name,
    value,
    onChange,
    onFocus: handleFocus,
    onBlur: handleBlur,
    readOnly: disabled,
    style,
    className: `w-full pl-5 pr-3 h-[65px] text-white bg-transparent border-[2px] border-[#fff] pt-4 rounded-full outline-none focus:border-orange-500 transition-all peer font-Jost text-[16px] ${
      textarea ? "resize-none" : "h-[65px]"
    } pl-10`,
  };

  return (
    <div className="relative mb-4 w-full">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500 font-Jost text-[14px]">
          {icon}
        </div>
      )}
      {textarea ? (
        <textarea
          {...commonProps}
          rows={4}
          className="w-full pl-5 pr-3 pt-6 h-[120px] text-white bg-white border-[2px] border-[#ff5602] color-[#000] rounded-[15px] outline-none focus:border-[#ff5602] transition-all peer font-Jost text-[16px]"
        />
      ) : (
        <input {...commonProps} type={type} />
      )}
      <label
        className={`absolute left-6 top-3 -translate-y-1/2 text-gray-400 transition-all padding-top-2  pointer-events-none font-Jost
          ${
            focused || value
              ? "top-4 left-10 text-sm text-orange-500"
              : "text-[#fff]"
          }`}
      >
        {label}
      </label>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default TextFieldComp;
