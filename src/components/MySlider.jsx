import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import jenny from "../assets/jenny.png";

const MySlider = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    arrows: false, 
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const slides = [1, 2, 3];

  return (
    <div className="slider-container container py-24">
      <Slider ref={sliderRef} {...settings}>
        {slides.map((_, i) => (
          <div key={i} className="container ">
            <div className="flex gap-28">
            
              <div>
                <h3 className="text-[38px] font-medium mb-4">
                  What our clients say about us
                </h3>
                <p className="text-[16px] opacity-70">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
                </p>
              </div>

              
              <div>
                <p className="text-[32px] font-medium leading-snug">
                  "The best agency we’ve worked with so far. They understand our
                  product and are able to add new features with a great focus."
                </p>

                <div className="flex items-center gap-4 pt-20">
                  <img
                    src={jenny}
                    alt="Jenny Wilson"
                    className="w-16 h-20 rounded-full "
                  />
                  <div>
                    <h3 className="text-[20px] font-medium">Jenny Wilson</h3>
                    <p className="text-[12px] opacity-70">Vice President</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

   
      <div className="flex justify-end gap-4  mr-14 z-40">
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="px-4 py-2 text-gray-500   rounded-full hover:bg-[#5239fa]  hover:text-white"
        >
         ❮
        </button>
        <button
          onClick={() => sliderRef.current.slickNext()}
          className="px-4 py-2  text-gray-500  rounded-full hover:bg-[#5239fa] hover:text-white"
        >
          ❯
        </button>
      </div>   
    </div>
  );
};

export default MySlider;
