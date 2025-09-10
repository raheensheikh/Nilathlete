"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/GlobalBtn";
import { TiTick } from "react-icons/ti";
import { useRouter } from "next/navigation";
import Modal from "@/components/Modal";
import AddSubscriptionModal from "@/components/AddSubscriptionModal";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setLogin } from "@/redux/slices/userSlice";
import { useSelector } from "react-redux";

const subscriptionPlans = [
  {
    title: "Basic Package",
    price: "$9.99",
    duration: "Monthly",
    features: [
      "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      "Veniam molestias, sapiente dolorem expedita ut esse praesentium.",
      "Iusto impedit id vel.",
    ],
    subPackage: "basic",
  },
  {
    title: "Golden Package",
    price: "$99.99",
    duration: "Monthly",
    features: [
      "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      "Veniam molestias, sapiente dolorem expedita ut esse praesentium.",
      "Iusto impedit id vel.",
    ],
    subPackage: "gold",
  },
  {
    title: "Ultimate Package",
    price: "$99.99",
    duration: "Monthly",
    features: [
      "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      "Veniam molestias, sapiente dolorem expedita ut esse praesentium.",
      "Iusto impedit id vel.",
    ],
    subPackage: "ultimate",
  },
];

const SubscriptionSection: React.FC = () => {
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [type, setType] = useState("");
  const [subPackage, setSubPackage] = useState("");
  const [userData, setUserData] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();
  const storedToken = localStorage.getItem("token");

  const getSubscription = async () => {
    const body = {
      receipt: "aaa233e",
      type: type,
      source: "web",
      package: subPackage,
    };
    console.log(body);
    const { response, error } = await apiHelper(
      "POST",
      "subscription/add",
      {},
      body
    );
    if (response) {
      localStorage.setItem("user", JSON.stringify(response.data.response.data));
      setUserData(response.data.response.data);
      setIsAddCardModalOpen(false); // close card modal
      setIsSuccessModalOpen(true); // ✅ show success modal
    } else {
      toast.error(error);
    }
  };

  const handleSubscriptionSuccess = () => {
    getSubscription();
  };

  const handlePushToDashboard = () => {
    router.push("/dashboard");
  };

  return (
    <div className="py-10 px-6 flex items-center justify-center">
      <div className="container">
        <h2 className="text-[30px] font-bold text-center sm:mb-6 font-Jost text-[#000]">
          Subscription
        </h2>
        <div className="w-full min-h-[65vh] flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto">
            {subscriptionPlans.map((plan, index) => (
              <div
                key={index}
                className="bg-[#0D1B2A] text-white p-6 rounded-lg shadow-lg sm:mt-8 relative flex flex-col"
              >
                <h3 className="text-[30px] font-bold text-[#FF5600] text-center font-Jost">
                  {plan.title}
                </h3>
                <p className="text-[35px] font-bold text-center text-[#FF5600] font-Jost">
                  {plan.price}/
                  <span className="text-[16px] font-bold ml-1">
                    {plan.duration}
                  </span>
                </p>
                <hr className="border-t-2 border-[#FF5600] my-4" />
                <ul className="mt-4 mb-6 space-y-2 text-sm flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <TiTick className="text-xl mt-1 text-green-400 flex-shrink-0" />
                      <span className="ml-2 font-Jost text-[16px]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-center mt-auto">
                  <Button
                    text="Subscribe Now"
                    onClick={() => {
                      setSubPackage(plan.subPackage);
                      setType(plan.duration);
                      setIsAddCardModalOpen(true);
                    }}
                    className="global-btn"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center sm:mt-8 mt-4">
          <Button
            text="One Week For Free Trial"
            textColor="white"
            className="sm:text-lg text-sm"
            onClick={handlePushToDashboard}
          />
        </div>

        <AddSubscriptionModal
          open={isAddCardModalOpen}
          onClose={() => setIsAddCardModalOpen(false)}
          onSuccess={handleSubscriptionSuccess}
        />

        <Modal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          title="Congratulations"
          message="Your profile has been created successfully."
          buttonText="Continue"
          icon={
            <img
              src="/images/checkIcon.png"
              alt="check-icon"
              className="text-white text-6xl"
            />
          }
          headerBgColor="bg-[#0B192C]"
          textColor="text-gray-800"
          buttonBgColor="bg-orange-500"
          buttonHoverColor="hover:bg-orange-600"
          onClick={() => {
            setIsSuccessModalOpen(false);
            dispatch(setLogin({ user: userData, token: storedToken }));
            router.replace("/dashboard");
          }}
        />
      </div>
    </div>
  );
};

export default SubscriptionSection;
