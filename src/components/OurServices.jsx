import React from "react";
import { motion } from "framer-motion";
import { FaShippingFast, FaBoxOpen, FaClipboardCheck, FaMapMarkedAlt, FaTruck, FaClock } from "react-icons/fa";
import Paragaraph from "./shared/Paragaraph";

const services = [
  {
    title: "Fast Shipping",
    description: "We ensure speedy delivery for all your parcels without delays. Our advanced logistics network allows you to receive your shipments quickly, whether it's local or international. Experience reliable shipping every time.",
    icon: <FaShippingFast size={30} className="text-blue-500" />,
  },
  {
    title: "Secure Packaging",
    description: "Your items are packed securely to ensure safe arrival. We use high-quality materials and protective techniques so your products remain intact from pickup to delivery. No more worries about damages during transit.",
    icon: <FaBoxOpen size={30} className="text-green-500" />,
  },
  {
    title: "Order Tracking",
    description: "Track your parcels in real-time through our online system. You will always know where your shipment is, estimated delivery time, and any updates during transit. Transparency is our priority.",
    icon: <FaMapMarkedAlt size={30} className="text-yellow-500" />,
  },
  {
    title: "Verified Delivery",
    description: "We confirm delivery to ensure your package reaches the right person. Our delivery staff verify recipients and obtain proof of delivery, giving you peace of mind and accountability.",
    icon: <FaClipboardCheck size={30} className="text-red-500" />,
  },
  {
    title: "Efficient Transport",
    description: "Our transport network is optimized for speed and efficiency. Using the latest routing and scheduling technology, we minimize delays and maximize reliability across all routes.",
    icon: <FaTruck size={30} className="text-purple-500" />,
  },
  {
    title: "24/7 Support",
    description: "We provide round-the-clock customer support for all inquiries. Whether it’s tracking issues, booking questions, or general concerns, our friendly support team is ready to assist at any time.",
    icon: <FaClock size={30} className="text-pink-500" />,
  },
];


const OurServices = () => {
  return (
    <div className="bg-secondary rounded-2xl p-10">
      <div className="text-center space-y-4 mb-10">
        <h1 className="font-semibold text-4xl text-white">Our Services</h1>
        <div className="w-[60%] mx-auto">
          <Paragaraph
            value="Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time."
          />
        </div>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center hover:bg-primary text-center cursor-pointer transform transition-transform duration-300 hover:scale-105"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6, type: "spring" }}
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-xl text-secondary font-bold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-sm">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
