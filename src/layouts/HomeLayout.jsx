import React from "react";
import Navbar from "../components/shared/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/shared/Footer";

const HomeLayout = () => {
  return (
   <div className="bg-base-100">
     <div className="flex flex-col container mx-auto gap-10 h-screen">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
   </div>
  );
};

export default HomeLayout;
