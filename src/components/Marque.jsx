import Marquee from "react-fast-marquee";
import image1 from "../assets/brands/amazon.png";
import image2 from "../assets/brands/casio.png";
import image3 from "../assets/brands/moonstar.png";
import image4 from "../assets/brands/randstad.png";
import image5 from "../assets/brands/star.png";

const Marque = () => {
  const images = [image1, image2, image3, image4, image5];

  return (
    <div className="py-8 w-[90%] mx-auto ">
      <h1 className="font-bold text-2xl text-center mb-9 text-secondary" >
        We've helped thousands of sales teams
      </h1>
      <Marquee autoFill={true} speed={40}>
        {images.map((img, idx) => (
          <div key={idx} className="mx-8 flex items-center justify-center">
            <img src={img} alt={`brand-${idx}`} width={100} height={70} className="object-contain" />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default Marque;
