"use client";
import React, { useState } from "react";
import Logo from "./Logo";
import Button from "./Button";
import { Link, NavLink } from "react-router"; // Ensure react-router-dom
import { FaArrowRight } from "react-icons/fa";
import { CiMenuFries } from "react-icons/ci";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="bg-white px-6 py-3 mt-4 rounded-xl shadow-lg flex items-center justify-between relative">
      {/* Mobile Menu Icon */}
      <div className="lg:hidden cursor-pointer" onClick={toggleMenu}>
        <CiMenuFries size={25} />
      </div>

      {/* Logo */}
      <Logo />

      {/* Desktop Links */}
      <ul className="hidden lg:flex gap-8">
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/services"}>Services</NavLink>
        </li>
        <li>
          <NavLink to={"/about-us"}>About Us</NavLink>
        </li>
        <li>
          <NavLink to={"/coverage"}>Coverage</NavLink>
        </li>
        <li>
          <NavLink to={"/pricing"}>Pricing</NavLink>
        </li>
        <li>
          <NavLink to={"/be-a-rider"}>Be A Rider</NavLink>
        </li>
      </ul>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col gap-4 p-4 rounded-b-xl z-50">
          <li>
            <NavLink to={"/"} onClick={toggleMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to={"/services"} onClick={toggleMenu}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to={"/about-us"} onClick={toggleMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to={"/coverage"} onClick={toggleMenu}>
              Coverage
            </NavLink>
          </li>
          <li>
            <NavLink to={"/pricing"}>Pricing</NavLink>
          </li>

          <li>
            <NavLink to={"/be-a-rider"}>Be A Rider</NavLink>
          </li>
        </ul>
      )}

      {/* Buttons */}
      <div className="flex items-center gap-2">
        <Link to={"/login"}>
          <button className="px-4 py-2 rounded-lg outline-1 text-center cursor-pointer font-semibold">
            Log In
          </button>
        </Link>
        <Link to={"/register"}>
          <Button className={"px-5 py-2 hidden lg:block"} value={"Register"} />
        </Link>
        <Link to={"/pricing"}>
          <p className="bg-black text-primary p-3 rounded-full hover:-rotate-60 transition-all duration-300 hover:scale-115 ">
            <FaArrowRight size={15} />
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
