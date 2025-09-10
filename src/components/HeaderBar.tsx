import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "@/redux/slices/searchSlice";
import { useState } from "react";

const HeaderBar: React.FC = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setSearchQuery(search));
  };
  return (
    <div className="main_body">
      <section className="dashboar_sec">
        <div className="container-fluid">
          <div className="row">
            {/* Sidebar */}
            <div className="col-span-12 md:col-span-2">
              <div className="side_bar p-4 bg-gray-100 min-h-screen">
                <div className="logo_mian mb-4">
                  <Link href="/dashboard">
                    <Image
                      src="/assets/images/logo.png"
                      alt="Logo"
                      width={150}
                      height={50}
                      className="img-fluid"
                    />
                  </Link>
                </div>
                <button type="button" className="btn-close"></button>

                {/* Navigation */}
                <nav className="dash_nav">
                  <ul className="space-y-4">
                    <li>
                      <Link
                        href="/home"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_1.png"
                          alt="Home"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Home</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/total_driver"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_8.png"
                          alt="Total Driver"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Total Driver</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/messages"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_2.png"
                          alt="Emergency SOS"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Emergency SOS</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/setting"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_4.png"
                          alt="Setting"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Setting</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/profile"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_3.png"
                          alt="Profile"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Profile</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/enroll-driver"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_9.png"
                          alt="Enroll Driver"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Enroll Driver</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/payment_history"
                        className="flex items-center space-x-2"
                      >
                        <Image
                          src="/assets/images/men_5.png"
                          alt="Payment History"
                          width={20}
                          height={20}
                          className="img-fluid"
                        />
                        <span>Payment History</span>
                      </Link>
                    </li>
                  </ul>
                </nav>

                {/* Logout Button */}
                <div className="log_out mt-8">
                  <button className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-md">
                    <Image
                      src="/assets/images/lo.png"
                      alt="Logout"
                      width={20}
                      height={20}
                      className="img-fluid"
                    />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-10">
              <div className="right_dash">
                <div className="top_bar bg-white shadow-md p-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <button className="side_btn text-gray-500">
                        <i className="fas fa-bars"></i>
                      </button>
                      <form onSubmit={handleSearch} className="relative">
                        <input
                          type="text"
                          placeholder="Search..."
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="border rounded-md px-4 py-2"
                        />
                        <button
                          type="submit"
                          className="absolute right-2 top-2 text-gray-500"
                        >
                          <i className="fas fa-search"></i>
                        </button>
                      </form>
                    </div>

                    <div className="dash_menu">
                      <ul className="flex items-center space-x-4">
                        <li>
                          <Link href="#">
                            <Image
                              src="/assets/images/men.png"
                              alt="Menu"
                              width={30}
                              height={30}
                              className="img-fluid"
                            />
                          </Link>
                        </li>
                        <li className="relative">
                          <Link href="/notification">
                            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                              2
                            </span>
                            <Image
                              src="/assets/images/bell.png"
                              alt="Notification"
                              width={30}
                              height={30}
                              className="img-fluid bell"
                            />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeaderBar;
