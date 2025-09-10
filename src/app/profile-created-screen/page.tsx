"use client";
import React, { useState } from "react";
import { Button, Card, Avatar } from "@mui/material";
import { FaPhone, FaEnvelope, FaCheckCircle } from "react-icons/fa";
import Layout from "@/components/Layout";
import { CircularProgress } from "@mui/material";
import GlobalBtn from "@/components/GlobalBtn";
import ConfirmationModal from "@/components/ConfirmationModal";
import { IoClose } from "react-icons/io5";
import { useRouter } from "next/navigation";

const skills = [
    { name: "PHP", value: 86 },
    { name: "Java", value: 48 },
    { name: "MySQL", value: 76 },
    { name: "React N", value: 34 },
    { name: "CSS", value: 86 },
]

const ProfileDetails = () => {
      const router = useRouter();
    
    const handleChatPush = () => {
        router.push('/chat');
    };
    return (
        <Layout>
            <div className="bg-gray-100 p-6 rounded-lg shadow-lg">
                <div className="flex sm:flex-row flex-col items-center justify-between">
                    <div className="flex flex-col items-center gap-4">
                        <Avatar src="images/user-pfp.png" alt="John Smith" className="w-16 h-16 self-start" />
                        <div>
                            <h2 className="text-xl font-Jost text-black font-semibold">John Smith</h2>
                            <p className="font-Inter text-black text-sm">
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Distinctio ratione nostrum corporis illum reprehenderit aspernatur eveniet dolore rerum quidem! Placeat, magnam iste. Fugiat fugit aut quam molestias vitae quas ipsa! Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus eaque praesentium ducimus dolorem voluptatum!
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <GlobalBtn text="Message" textColor="#FF5600" hoverColor="" bgColor="transparent" onClick={handleChatPush} className="border border-[#FF5600]" />
                    </div>
                </div>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 my-4">
                    <FaEnvelope className="text-white text-3xl p-2 bg-orange-500 rounded-2xl" />
                    <FaPhone className="text-white text-3xl p-2 bg-orange-500 rounded-2xl" />
                    <img src="/images/location-vector.png" className="p-2 bg-orange-500 rounded-2xl" />
                </div>

                <Card className="p-4 bg-black text-white flex justify-between items-center w-full sm:w-[15rem]" style={{ borderRadius: '10px', backgroundColor: '#0B192C' }}>
                    <div>
                        <h4 className="text-white font-Jost font-medium">My Resume</h4>
                        <p className="text-sm text-white font-Jost">david_resume.pdf</p>
                    </div>
                </Card>

                <div>
                    <h3 className="text-xl font-Jost font-medium mt-6">Skills</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-7 gap-4 mt-4">
                        {skills.map((skill, index) => (
                            <Card key={index} style={{ backgroundColor: '#0B192C', borderRadius: '10px' }} className="p-4 text-center text-white flex flex-col items-center">
                                <div className="relative">
                                    <CircularProgress
                                        variant="determinate"
                                        value={80}
                                        color="warning"
                                        size={80}
                                        thickness={5}
                                        className="absolute text-gray-700"
                                    />
                                    <CircularProgress
                                        variant="determinate"
                                        value={skill.value}
                                        size={80}
                                        color="warning"
                                        thickness={5}
                                    />
                                    <div className="absolute inset-0 flex items-center text-white justify-center text-lg font-bold">
                                        {skill.value}%
                                    </div>
                                </div>
                                <p className="mt-2 text-white font-Jost font-medium">{skill.name}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="mt-6 font-Jost text-black text-center sm:text-left">
                    <p>johnsmith@gmail.com</p>
                    <p>+1 234 567 8963</p>
                    <p>December 25, 1990</p>
                    <p>199 Water Street 24TH, New York</p>
                    <p>Education: BSCS</p>
                    <p>Institution: ABC Institute</p>
                    <p>Certifications and License: XYZ</p>
                </div>
            </div>
            </Layout>
    );
};

export default ProfileDetails;
