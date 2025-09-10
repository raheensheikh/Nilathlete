"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import GlobalBtn from "./GlobalBtn";
import Modal from "./Modal";  
import { RiEmotionHappyLine } from "react-icons/ri";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/userSlice";
import { useRouter } from "next/navigation";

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
    subPackage: "golden",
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

interface SwipeSubsCardsProps {
  cards?: any[]; // You can make this more specific if you know the card structure
}

const SwipeSubsCards: React.FC<SwipeSubsCardsProps> = ({ cards }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [type, setType] = useState("Monthly");
  const [subPackage, setSubPackage] = useState("gold");
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState({});
  const dispatch = useDispatch();
  const router = useRouter();

  // const handleSub = async (item: any) => {
  //   setLoading(true);
  //   const body = {
  //     receipt: "aaa233e",
  //     type: item.duration,
  //     source: "web",
  //     package: item.subPackage,
  //   };
  //   console.log(body);
  //   const { response, error } = await apiHelper(
  //     "POST",
  //     "subscription/add",
  //     {},
  //     body
  //   );
  //   if (response) {
  //     setLoading(false);
  //     console.log(response.data);
  //     setUserData(response.data.response.data);
  //     setIsModalOpen(true);
  //   } else {
  //     setLoading(false);
  //     toast.error(error);
  //   }
  // };
  const handleSub = async (item: any) => {
    if (!cards || cards.length === 0) {
      toast.error("Please add card first");
      return; // stop here
    }

    setLoading(true);
    const body = {
      receipt: "aaa233e",
      type: item.duration,
      source: "web",
      package: item.subPackage,
    };
    console.log(body);

    const { response, error } = await apiHelper(
      "POST",
      "subscription/add",
      {},
      body
    );
    if (response) {
      setLoading(false);
      console.log(response.data);
      setUserData(response.data.response.data);
      setIsSuccessModalOpen(true); // Open success modal instead
    } else {
      setLoading(false);
      toast.error(error);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center p-0 sm:p-6 rounded-xl">
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        className="w-[100%] sm:w-[90%] max-w-[240px] sm:max-w-[400px] pb-6"
      >
        {subscriptionPlans.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="rounded-xl bg-[#0B192C] text-white p-6 shadow-lg w-full">
              <h3 className="text-2xl font-Jost font-bold text-center text-[#FF5600]">
                {item.title}
              </h3>
              <p className="text-3xl text-center mt-2 font-Jost font-semibold text-[#FF5600]">
                {item.price}/{" "}
                <span className="text-sm font-Jost font-light">Monthly</span>
              </p>

              <ul className="mt-4 space-y-3">
                {[...Array(3)].map((_, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-lg">✔</span>
                    <p className="text-sm font-Jost">
                      Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.
                      Quisque At Porta Lorem. Mauris A Turpis Eget Sapien
                      Pharetra Gravida Enitum Augue Quis.
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col items-center">
                <GlobalBtn
                  text={loading ? "Subscribing..." : "Subscribe Now"}
                  fullWidth
                  textColor="white"
                  onClick={() => handleSub(item)}
                  disabled={loading}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Modal
        isOpen={isSuccessModalOpen}
        onClose={() => {
          dispatch(setUser(userData));
          localStorage.setItem("user", JSON.stringify(userData));
          setIsSuccessModalOpen(false);
          router.replace("/dashboard");
        }}
        title="Congratulations"
        message="Your Payment has been processed successfully."
        buttonText="Continue to Dashboard"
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
          router.replace("/dashboard");
        }}
      />
    </div>
  );
};

export default SwipeSubsCards;
