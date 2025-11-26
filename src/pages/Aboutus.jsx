import { useState } from "react";

const tabs = [
  {
    id: "story",
    title: "Story",
    content:
      "We started with a simple promise — to make parcel delivery fast, reliable, and stress-free. Over the years, our commitment to real-time tracking, efficient logistics, and customer-first service has made us a trusted partner for thousands. Whether it's a personal gift or a time-sensitive business delivery, we ensure it reaches its destination — on time, every time. Our journey began with just a few dedicated individuals and a mission to redefine the standards of modern parcel delivery. As customer expectations evolved, so did our services, adopting advanced tracking systems, faster delivery routes, and seamless communication. Today, our story stands as a testament to innovation, trust, and a genuine commitment to our customers. Every parcel we handle carries not only items but also emotions, responsibilities, and promises — and we honor each one with utmost care.",
  },
  {
    id: "mission",
    title: "Mission",
    content:
      "Our mission is to simplify delivery for everyone. We focus on speed, transparency, and customer satisfaction. With advanced tracking, optimized logistics, and dedicated support teams, we ensure every parcel is handled with precision and care. We aim to eliminate the stress associated with delivery delays and uncertainties by offering a service that is fast, clear, and dependable. Our mission extends beyond transporting packages — we aspire to build long-term relationships, empower businesses with reliable shipping solutions, and provide individuals with a hassle-free delivery experience. Each day, we work to improve our technologies, enhance our infrastructure, and elevate the standards of postal services nationwide.",
  },
  {
    id: "success",
    title: "Success",
    content:
      "Through dedication, innovation, and a customer-first approach, we have achieved remarkable milestones. Our 98% on-time delivery rate reflects our commitment to excellence and reliability. Over the years, we have expanded our delivery network, built partnerships with leading businesses, and earned the trust of thousands of satisfied clients. Our success is not just measured by numbers — it lies in the positive experiences, seamless deliveries, and long-term relationships we have nurtured. By continuously improving our systems, training our teams, and adopting the latest logistics technologies, we ensure that every shipment — whether big or small — contributes to our journey of growth and success.",
  },
  {
    id: "team",
    title: "Team & Others",
    content:
      "Our team consists of passionate individuals dedicated to making every delivery experience smooth and worry-free. From logistics professionals and technical experts to customer service teams and support staff — each member plays a crucial role in ensuring timely and safe deliveries. Our workforce is trained to handle modern logistics challenges, maintain efficiency under pressure, and provide unmatched customer support. Beyond our core team, we collaborate with transportation partners, warehouse specialists, and technology providers to maintain a strong and reliable service ecosystem. Together, we work with one shared purpose: to make parcel delivery effortless, trustworthy, and accessible to everyone.",
  },
];

export default function AboutUs() {
  const [active, setActive] = useState("story");

  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-10 rounded-xl bg-white">
      {/* Header */}
      <div className="p-6 border-b-2 border-dashed border-secondary pb-6 md:pb-9 mb-6 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">About Us</h1>
        <p className="text-gray-600 max-w-full md:max-w-xl text-sm md:text-base">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
        </p>
      </div>

      {/* Tabs */}
      <div className="p-2 md:p-6 rounded-xl">
        <div className="flex gap-4 md:gap-10 mb-4 md:mb-6 text-sm md:text-xl overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`flex-shrink-0 transition font-medium whitespace-nowrap px-2 md:px-0 py-2 md:py-0 ${
                active === tab.id
                  ? "text-secondary border-b-2 border-secondary"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="text-gray-700 leading-6 md:leading-7 text-sm md:text-base">
          {tabs
            .filter((t) => t.id === active)
            .map((t) => (
              <p key={t.id} className="mb-4 md:mb-6">
                {t.content}
              </p>
            ))}
        </div>
      </div>
    </div>
  );
}
