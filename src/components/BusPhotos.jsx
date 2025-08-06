import React from "react";
import Slider from "react-slick";

// Import slick-carousel CSS files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BusPhotos = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    dots: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,  
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 1, 
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 0, 
        settings: {
          slidesToShow: 1,  
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    
        <Slider {...settings} className="offer-slider">
          <div className="px-2">
            <img
              src="assets/images/buses/1.jpeg"
              alt="Image 1"
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
          <div className="px-2">
            <img
              src="assets/images/buses/2.jpeg"
              alt="Image 2"
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
          <div className="px-2">
            <img
              src="assets/images/buses/3.jpeg"
              alt="Image 3"
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
        </Slider>
      
  );
};

export default BusPhotos;
