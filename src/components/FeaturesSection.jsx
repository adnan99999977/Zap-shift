import { motion } from "framer-motion";
import customerTop from "../assets/customer-top.png";
import safeDelivery from "../assets/safe-delivery.png";
import locationMerchant from "../assets/location-merchant.png";

const features = [
  {
    title: "Live Parcel Tracking",
    desc:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    icon: customerTop,
  },
  {
    title: "100% Safe Delivery",
    desc:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    icon: safeDelivery,
  },
  {
    title: "24/7 Call Center Support",
    desc:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    icon: locationMerchant,
  },
];
export default function FeaturesSection() {
  return (
    <div className="w-[90%] mx-auto py-16  border-t-2 border-b-2 border-secondary border-dashed border-gray-300">
      <div className="max-w-6xl mx-auto px-4  space-y-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-6"
          >
            {/* Icon */}
            <img
              src={feature.icon}
              alt="feature icon"
              className="w-40 opacity-80"
            />

            {/* Content */}
            <div>
              <h2 className="text-2xl font-bold text-secondary mb-2">
                {feature.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
