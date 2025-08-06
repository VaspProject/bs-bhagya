import React, { useEffect, useState } from "react";
import Slider from "react-slick";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getData, AppUrl } from "../config/api/utilities";
import { Skeleton } from "@mantine/core";

const HeroSlider = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanner = async () => {
      const res = await getData("get/banners");
      if (res && res.length > 0) {
        setImages(res);
      }
      setLoading(false);
    };
    fetchBanner();
  }, []);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    dots: false,
    arrows: false,
  };

  return (
    <>
      <section className="relative bg-gray-50">
        {loading ? (
          <Slider {...settings} className="offer-slider">
            {Array.from({ length: 3 }).map((_, index) => (
              <div className="px-2" key={index}>
                <Skeleton
                  height={200}
                  className="w-full object-cover rounded-md"
                />
              </div>
            ))}
          </Slider>
        ) : (
          <Slider {...settings} className="offer-slider">
            {images.length === 1
              ? [1, 2, 3].map((_, index) => (
                  <div className="" key={index}>
                    <img
                      src={AppUrl + "/" + images[0].image_path}
                      alt={`Image ${images[0].id}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))
              : images.map((b_img) => (
                  <div className="" key={b_img.id}>
                    <img
                      src={AppUrl + "/" + b_img.image_path}
                      alt={`Image ${b_img.id}`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
          </Slider>
        )}

        <div className="absolute top-2 md:top-12 left-1/2 transform -translate-x-1/2 flex flex-col justify-center items-center text-center md:px-4">
          <h1 className="text-sm sm:text-4xl md:text-5xl font-bold text-white drop-shadow-md md:mb-4">
            Book Bus Tickets Online
          </h1>
          <h2 className="text-xs sm:text-lg md:text-xl font-semibold text-[#fff] drop-shadow-sm">
            Hassle-free, reliable, and affordable bus booking with careBus.
          </h2>
        </div>
      </section>
    </>
  );
};

export default HeroSlider;
