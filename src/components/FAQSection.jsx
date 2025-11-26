import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";

const faqs = [
  {
    question: "How does this posture corrector work?",
    answer:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
  },
  {
    question: "Is it suitable for all ages and body types?",
    answer:
      "Yes! It is designed to fit and support people of all ages and various body shapes comfortably.",
  },
  {
    question: "Does it really help with back pain and posture improvement?",
    answer:
      "Definitely. Regular usage can reduce back pain and improve posture significantly over time.",
  },
  {
    question: "Does it have smart features like vibration alerts?",
    answer:
      "Some models include vibration reminders that notify you when you slouch.",
  },
  {
    question: "How will I be notified when the product is back in stock?",
    answer:
      "You will receive an email or SMS notification once the product becomes available again.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="w-[90%] mx-auto py-16 text-center">
      <h2 className="text-4xl font-bold text-gray-800">
        Frequently Asked Question (FAQ)
      </h2>

      <p className="text-gray-600 max-w-2xl mx-auto mt-3">
        Enhance posture, mobility, and well-being effortlessly with Posture Pro.
        Achieve proper alignment, reduce pain, and strengthen your body with ease!
      </p>

      <div className="mt-10 space-y-4 max-w-5xl mx-auto text-left">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`border border-gray-300 rounded-xl p-4 cursor-pointer transition-all ${
              openIndex === index ? "bg-[#E8F7F6] border-[#7AC6C4]" : "bg-white"
            }`}
            onClick={() => toggle(index)}
          >
            {/* Question Row */}
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">{faq.question}</h3>

              <motion.span
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-gray-600"
              >
                ▼
              </motion.span>
            </div>

            {/* Dropdown Answer */}
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-gray-700 mt-3">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* See More Button */}
        <Link to={'/pricing'}>
      <div className="mt-10">
        <button className="px-8 py-3 bg-primary rounded-full text-gray-800 font-semibold flex items-center gap-2 mx-auto">
          See More FAQ’s
          <p className="bg-black text-primary p-3 rounded-full hover:-rotate-60 transition-all duration-300 hover:scale-115 ">
            <FaArrowRight size={15} />
          </p>
        </button>
      </div>
        </Link>
    </div>
  );
}
