import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import image from '../assets/customer-top.png'

// Testimonial data
const data = [
  {
    id: 1,
    bgColor: "#0275144d",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Awlad Hossin",
    role: "Senior Product Designer",
    desc: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine.",
  },
  {
    id: 2,
    bgColor: "#0274644d",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
    name: "Nasir Uddin",
    role: "CEO",
    desc: "It helps maintain proper posture throughout the day by encouraging good habits.",
  },
  {
    id: 3,
    bgColor: "#0275644d",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "Rasel Ahamed",
    role: "CTO",
    desc: "Enhances posture, mobility, and well-being effortlessly with Posture Pro.",
  },
];

export default function TestimonialSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const next = () => setActiveSlide((prev) => (prev + 1) % data.length);
  const prev = () => setActiveSlide((prev) => (prev - 1 + data.length) % data.length);

  const getStyles = (index) => {
    if (activeSlide === index)
      return { opacity: 1, transform: "translateX(0px) translateZ(0px) rotateY(0deg)", zIndex: 10 };
    else if (activeSlide - 1 === index || (activeSlide === 0 && index === data.length - 1))
      return { opacity: 1, transform: "translateX(-240px) translateZ(-400px) rotateY(35deg)", zIndex: 9 };
    else if (activeSlide + 1 === index || (activeSlide === data.length - 1 && index === 0))
      return { opacity: 1, transform: "translateX(240px) translateZ(-400px) rotateY(-35deg)", zIndex: 9 };
    else if (activeSlide - 2 === index)
      return { opacity: 1, transform: "translateX(-480px) translateZ(-500px) rotateY(35deg)", zIndex: 8 };
    else if (activeSlide + 2 === index)
      return { opacity: 1, transform: "translateX(480px) translateZ(-500px) rotateY(-35deg)", zIndex: 8 };
    else if (index < activeSlide - 2)
      return { opacity: 0, transform: "translateX(-480px) translateZ(-500px) rotateY(35deg)", zIndex: 7 };
    else if (index > activeSlide + 2)
      return { opacity: 0, transform: "translateX(480px) translateZ(-500px) rotateY(-35deg)", zIndex: 7 };
  };

  return (
    <div className="w-full flex flex-col items-center justify-center py-16 ">
      <img className="my-5" src={image} alt="" />
      <h2 className="text-4xl font-bold mb-8 text-secondary">What our customers are sayings</h2>
      <p className='text-[#0f3813] text-md w-[60%] mx-auto text-center font-semibold my-6'>
        Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!
      </p>

      <div className="relative w-[362px] h-[300px] perspective-3d">
        {data.map((item, i) => (
          <React.Fragment key={item.id}>
            <div
              className="absolute top-0 left-0 w-full h-full rounded-lg flex flex-col border border-secondary justify-start items-center p-6 text-white"
              style={{
                background: item.bgColor,
                boxShadow: `0 5px 20px ${item.bgColor}30`,
                ...getStyles(i),
                transition: "transform 0.5s ease, opacity 0.5s ease",
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-16 h-16 rounded-full border-2 border-white object-cover mb-4"
              />
              <h3 className="text-xl font-bold">{item.name}</h3>
              <p className="text-sm italic mb-2">{item.role}</p>
              <p className="mt-2 text-center">{item.desc}</p>
            </div>
            <div
              className="absolute w-full h-16 bottom-[-60px] rounded-lg"
              style={{
                background: `linear-gradient(to bottom, ${item.bgColor}40, transparent)`,
                ...getStyles(i),
                transition: "transform 0.5s ease, opacity 0.5s ease",
              }}
            />
          </React.Fragment>
        ))}
      </div>

      <div className="flex gap-4 mt-12">
        <FaChevronLeft
          onClick={prev}
          size={30}
          className="cursor-pointer text-gray-800 hover:text-gray-600"
        />
        <FaChevronRight
          onClick={next}
          size={30}
          className="cursor-pointer text-gray-800 hover:text-gray-600"
        />
      </div>
    </div>
  );
}
