'use client';
import React from 'react';
import Logo from './Logo';
import Paragaraph from './Paragaraph';
import { Link } from 'react-router';
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='bg-black text-white rounded-lg p-5 flex flex-col gap-6 justify-center items-center'>
      
      {/* Logo */}
      <Logo className={'text-white'} />

      {/* Description */}
      <div className='w-full md:w-3/5 text-center'>
        <Paragaraph value={'Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.'} />
      </div>

      {/* Navigation Links */}
      <div className='w-full flex flex-col md:flex-row items-center justify-center border-t-2 border-secondary border-dashed border-b-2 py-6 mt-3 gap-4'>
        <ul className="flex flex-col md:flex-row gap-4 text-white text-center">
          <li><Link to={"/"}>Home</Link></li>
          <li><Link to={"/services"}>Services</Link></li>
          <li><Link to={"/about-us"}>About Us</Link></li>
          <li><Link to={"/coverage"}>Coverage</Link></li>
          <li><Link to={"/contact-us"}>Contact Us</Link></li>
        </ul>
      </div>

      {/* Social Links */}
      <div className='flex gap-6 mt-4'>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
          <FaFacebookF size={30} />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
          <FaYoutube size={30} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
          <FaLinkedinIn size={30} />
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
          <FaGithub size={30} />
        </a>
      </div>

      {/* Copyright */}
      <p className='mt-6 text-sm text-gray-400 text-center'>
        &copy; {new Date().getFullYear()} ZapShift. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
