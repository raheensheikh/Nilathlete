import { useEffect, useState } from "react";
import GlobalBtn from "./GlobalBtn";
import SwipeSubsCards from "./SwipeSubsCards";
import { apiHelper } from "@/services";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { setUser } from "@/redux/slices/userSlice";
import { useDispatch } from "react-redux";

const SubscriptionTab = ({ cards }) => {
  const [showUpgrade, setShowUpgrade] = useState(false);
  const { user } = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  console.log(user.subscription);

  useEffect(() => {
    if (user.is_subscribed === 1) {
      setShowUpgrade(false);
    } else {
      setShowUpgrade(true);
    }
  }, [user]);

  const handleUnSub = async () => {
    const { response, error } = await apiHelper(
      "POST",
      "subscription/unsubscribe",
      {},
      {}
    );
    if (response) {
      toast.success(response.data.message);
      console.log(response.data);
      dispatch(setUser(response.data.response.data));
      localStorage.setItem("user", JSON.stringify(response.data.response.data));
    } else {
      toast.error(error);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center sm:p-6 p-2 rounded-xl">
      <h2 className="text-xl font-Jost font-bold text-black text-center mb-4">
        You have subscribed to our{" "}
        <span className="text-[#FF5600] capitalize">
          {user?.subscription?.package}
        </span>{" "}
        package
      </h2>

      {/* Conditionally Render Subscription Card or SwipeSubsCards */}
      {showUpgrade ? (
        <SwipeSubsCards cards={cards} />
      ) : (
        <>
          <div className="rounded-xl bg-[#0B192C] text-white p-6 shadow-lg w-full sm:w-[380px] lg:w-[380px]">
            <h3 className="text-2xl font-Jost font-bold text-center text-[#FF5600] capitalize">
              {user?.subscription?.package} Package
            </h3>
            <p className="text-3xl text-[#FF5600] text-center mt-2 font-semibold">
              {user?.subscription?.package === "basic" ? "$9.99/" : "$99.9/"}{" "}
              <span className="text-sm font-Jost font-bold">Monthly</span>
            </p>

            <ul className="mt-4 space-y-3">
              {[...Array(3)].map((_, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-lg">✔</span>
                  <p className="text-sm font-Jost">
                    Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.
                    Quisque At Porta Lorem. Mauris A Turpis Eget Sapien Pharetra
                    Gravida Enitum Augue Quis.
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col items-center space-y-4 w-full sm:w-[380px] lg:w-[380px]">
            <GlobalBtn
              text="Unsubscribe"
              hoverColor=""
              fullWidth
              textColor="#FF5600"
              className="bg-[#FFAF9A] mt-2"
              onClick={handleUnSub}
            />
            <GlobalBtn
              text="Upgrade Subscription"
              fullWidth
              textColor="white"
              onClick={() => setShowUpgrade(true)}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default SubscriptionTab;
