import { FaBox, FaTruck, FaPeopleCarry, FaBoxOpen } from "react-icons/fa";

const ProgressTabs = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { id: 1, icon: FaBox },
    { id: 2, icon: FaTruck },
    { id: 3, icon: FaPeopleCarry },
    { id: 4, icon: FaBoxOpen }
  ];

  return (
    <div className="flex items-center justify-center space-x-4 md:space-x-6 lg:space-x-8 mt-6 overflow-x-auto px-4">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = currentStep >= step.id;

        return (
          <div key={step.id} className="flex items-center space-x-2 md:space-x-4 lg:space-x-8">
            {/* Step Icon */}
            <div className={`flex flex-col items-center ${isActive ? "text-blue-500" : "text-gray-400"}`}>
              <Icon className="text-xl sm:text-2xl md:text-3xl" />
              <div
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center mt-2 
                ${isActive ? "bg-blue-500" : "bg-gray-300"}`}
              >
                <span className="text-white text-xs font-bold">✔</span>
              </div>
            </div>

            {/* Line Between Steps (except last one) */}
            {index < steps.length - 1 && (
              <div className={`flex-1 border-dashed border-t-2 ${isActive ? "border-blue-500" : "border-gray-300"} w-6 sm:w-10`}></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProgressTabs;
