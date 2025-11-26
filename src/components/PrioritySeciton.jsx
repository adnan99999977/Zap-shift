import { motion } from "framer-motion";
import locationMerchant from "../assets/location-merchant.png"; 
import Merchant from "../assets/be-a-merchant-bg.png"

export default function PrioritySection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="w-[90%] mx-auto bg-secondary rounded-3xl p-10 md:p-11 my-12 text-white relative overflow-hidden"
    >
      {/* Background Line Light Effect */}
      <div className="absolute top-0 left-0 w-full opacity-40">
        <img
          src={Merchant}
          alt="bg wave"
          className="w-full object-cover rounded-3xl"
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Content */}
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold leading-snug text-white">
            Merchant and Customer Satisfaction  
            <br /> is Our First Priority
          </h2>

          <p className="text-gray-200 mt-4 leading-relaxed">
            We offer the lowest delivery charge with the highest value along with 
            100% safety of your product. ZapShift courier delivers your parcels in 
            every corner of Bangladesh right on time.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-[#D7F484] text-gray-800 font-semibold px-6 py-3 rounded-full">
              Become a Merchant
            </button>

            <button className="border border-[#D7F484] text-[#D7F484] font-semibold px-6 py-3 rounded-full">
              Earn with ZapShift Courier
            </button>
          </div>
        </div>

        {/* Right Image */}
        <motion.img
          src={locationMerchant}
          alt="boxes"
          className="w-[320px] md:w-[380px] opacity-90"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        />
      </div>
    </motion.div>
  );
}
