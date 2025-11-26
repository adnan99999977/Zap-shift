
import FAQSection from "./FAQSection";
import FeaturesSection from "./FeaturesSection";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import Marque from "./Marque";
import OurServices from "./OurServices";
import PrioritySection from "./PrioritySeciton";
import TestimonialCarousel from "./TestimonialCarousel";


const Home = () => {
  return <div className="flex flex-col gap-9">
    <Hero/>
    <HowItWorks/>
    <OurServices/>
     <Marque/>
     <FeaturesSection/>
     <PrioritySection/>
     <div className="hidden lg:block">
      <TestimonialCarousel/>
     </div>
     <FAQSection/>
  </div>;
};

export default Home;
