import React from "react";
import Logo from "../components/shared/Logo";
import { Outlet } from "react-router";
import authImage from "../assets/authImage.png";

const AuthLayout = () => {
  return (
    <div className="bg-[#fafdf0] min-h-screen">
      {/* Logo Section */}
      <div className="pt-5 px-4 sm:px-8 lg:px-20">
        <Logo />
      </div>

      {/* Main Content */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between max-w-6xl mx-auto px-4 py-10 gap-10">
        
        {/* Form Area */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <Outlet />
        </div>

        {/* Image Area */}
        <div className="hidden lg:flex w-1/2 justify-center">
          <img
            src={authImage}
            alt="Authentication Visual"
            className="h-[450px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
