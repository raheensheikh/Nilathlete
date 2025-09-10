"use client";
import { useState } from "react";
import { TextField, InputAdornment } from "@mui/material";
import Image from "next/image";
import Layout from "@/components/Layout";
import { CiCamera } from "react-icons/ci";
import EmailIcon from "@mui/icons-material/Email";

const ProfilePage = () => {
  return (
    <Layout>
      <div className="p-6 bg-white w-full">
        <h2 className="text-2xl font-semibold mb-6">Profile</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 rounded-lg col-span-1 h-fit">
            <div className="flex items-center space-x-3 relative">
              <Image
                src="/images/user-pfp.png"
                alt="Profile"
                width={80}
                height={80}
                className="rounded-full border"
              />
              <button className="absolute bottom-1 left-[40px] bg-[#0F1F3C] text-white rounded-full p-1">
                <CiCamera />
              </button>
              <div>
                <p className="font-bold text-[#0F1F3C]">John Smith</p>
                <p className="text-sm text-gray-500">📋 ID: #DR452SA54</p>
              </div>
            </div>
            <hr className="my-3" />

            <div className="space-y-4">
            <TextField
                id="outlined-multiline-flexible"
                placeholder="John Smith"
                multiline
                fullWidth
                maxRows={4}
              />
              <TextField
                id="outlined-multiline-flexible"
                placeholder="📧 example@domain.com"
                multiline
                fullWidth
                maxRows={4}
              />
              <TextField
                id="outlined-multiline-flexible"
                placeholder="📞 123 456 7890"
                multiline
                fullWidth
                maxRows={4}
              />
              <TextField
                id="outlined-multiline-flexible"
                placeholder=" 📍 199 Water Street 24TH, New York"
                multiline
                fullWidth
                maxRows={4}
              />
              <TextField
                id="filled-multiline-static"
                placeholder="Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                  non sit ipsum dolor sit amet consectetur adipisicing elit. Optio,
                  non sit."
                multiline
                fullWidth 
                maxRows={4}
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProfilePage;
