import { motion } from "framer-motion";
import { FaShippingFast, FaClipboardCheck, FaBoxOpen, FaMapMarkedAlt } from "react-icons/fa";

const steps = [
  {
    title: "Place Your Order",
    description: "Choose your service and place your order easily online.",
    icon: <FaClipboardCheck size={30} className="text-blue-500" />,
  },
  {
    title: "Fast Pickup",
    description: "Our team picks up your parcel from your doorstep swiftly.",
    icon: <FaShippingFast size={30} className="text-green-500" />,
  },
  {
    title: "Secure Delivery",
    description: "We ensure safe and timely delivery of your parcels.",
    icon: <FaBoxOpen size={30} className="text-yellow-500" />,
  },
  {
    title: "Track Your Parcel",
    description: "Track your shipment in real-time on our website.",
    icon: <FaMapMarkedAlt size={30} className="text-red-500" />,
  },
];

const HowItWorks = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-4xl md:text-4xl font-extrabold  mb-12 text-secondary ">
        How It Works
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6, type: "spring" }}
            whileHover={{ scale: 1.08 }}
          >
            <div className="mb-4">{step.icon}</div>
            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
            <p className="text-gray-600 text-sm">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
