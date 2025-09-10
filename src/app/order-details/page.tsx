"use client";

import Layout from "@/components/Layout";
import Image from "next/image";
import { FaMapMarkerAlt, FaMapPin, FaRegStickyNote } from "react-icons/fa";
import { MdMyLocation } from "react-icons/md";
import dynamic from "next/dynamic";
import ProgressTabs from "@/components/ProgressTabs";

const OrderDetails = () => {
  return (
    <Layout>
      <h1 className="text-2xl font-bold text-[#0F1F3C] mb-2">Order Details</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-lg shadow-md border h-fit">
          <div className="flex items-start space-x-4">
            <Image src="/images/order-logo.png" alt="Product" width={80} height={80} className="rounded-lg" />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-[#0F1F3C]">Lorem Ipsum</h2>
              <p className="text-gray-600 text-sm">
                Lorem ipsum dolor sit amet consectetur adipiscing elit, congue nisl rutrum platea lacus sapien.
              </p>
            </div>
            <span className="px-3 py-1 bg-[#0F1F3C] text-white text-xs font-semibold rounded-md">In Progress</span>
          </div>

          <hr className="my-4" />
          <a href="/driver-interface">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image src="/images/user-pfp.png" alt="Driver" width={40} height={40} className="rounded-full" />
              <div>
                <p className="font-bold text-[#0F1F3C]">John Smith</p>
                <p className="text-gray-500 text-sm">Driver</p>
              </div>
            </div>
            <p className="text-gray-700 font-bold">1.1Km</p>
          </div>
          </a>


          <div className="mt-4">
            <p className="font-bold text-[#0F1F3C] flex items-center space-x-4">
              <MdMyLocation className="text-blue-500 text-lg" />
              <span>Current Location</span>
            </p>
            <p className="text-gray-600 text-sm ml-8">2972 Westheimer, Santa Ana, Illinois</p>
          </div>

          <div className="mt-4">
            <p className="font-bold text-[#0F1F3C] flex items-center space-x-4">
              <FaMapMarkerAlt className="text-blue-500 text-lg" />
              <span>Drop Off Location</span>
            </p>
            <p className="text-gray-600 text-sm ml-8">1901 Thornridge Cir, Shiloh, 81063</p>
          </div>

          <div className="mt-4 space-y-2">
            <p className="font-bold text-[#0F1F3C]">Order Details</p>
            <p className="text-gray-800 text-sm">Order Number: <span className="text-gray-600">123485234786</span></p>
            <p className="text-gray-800 text-sm">Placed On: <span className="text-gray-600">01-01-2024</span></p>
          </div>

          <div className="mt-4">
            <p className="font-bold text-[#0F1F3C] flex items-center">
              <span>Additional Notes</span>
            </p>
            <p className="text-gray-600 text-sm mt-2">
              Lorem ipsum dolor sit amet consectetur siten adipiscing, elit congue nisl rutrum platea lacus sapien.
            </p>
          </div>
          <div className="mt-4">
          <ProgressTabs currentStep={1}/>
          </div>
        </div>

        <div className="rounded-lg">
          <Image src="/images/Rectangle-map.png" alt="Map" width={510} height={300} className="rounded-lg" />
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetails;
