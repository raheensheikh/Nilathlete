"use client";

import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import HeaderBar from "@/components/HeaderBar";
// import Footer from "@/components/Footer";

const Home: React.FC = () => {
  return (
    <>
      {/* Header Components */}
      <Header />
      <HeaderBar />

      <div className="container mx-auto px-4">
        <div className="col-xs-12 col-sm-12 col-md-12 noLeft">
          <div className="main_title">
            <h3>Category</h3>
          </div>
          <div className="right_dash catgory">
            <div className="row">
              <div className="col-xs-12 col-sm-12 col-md-12">
                <div className="totel_main">
                  <div className="row">
                    <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
                      <div
                        className="totel_box cursor-pointer"
                        onClick={() => (window.location.href = "/total_driver")}
                      >
                        <h3>50K</h3>
                        <h5>Total Enroll Driver</h5>
                      </div>
                    </div>
                    <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
                      <div
                        className="totel_box b cursor-pointer"
                        onClick={() => (window.location.href = "/dashboard_1")}
                      >
                        <h3>79K</h3>
                        <h5>Total Enroll Driver</h5>
                      </div>
                    </div>
                    <div className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
                      <div
                        className="totel_box g cursor-pointer"
                        onClick={() => (window.location.href = "/dashboard_1")}
                      >
                        <h3>37K</h3>
                        <h5>Total Enroll Driver</h5>
                      </div>
                    </div>
                  </div>

                  {/* Google Map Embed */}
                  <div className="main_map mt-4">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13026962.780839564!2d-106.25398202729606!3d37.142929584374194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2ssg!4v1684516104939!5m2!1sen!2ssg"
                      style={{ border: 0, width: "100%", height: "450px" }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Component */}
      {/* <Footer /> */}
    </>
  );
};

export default Home;
