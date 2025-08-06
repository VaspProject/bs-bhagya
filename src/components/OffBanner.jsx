import React, { useEffect, useState } from "react";
import Slider from "react-slick";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getData, AppUrl } from "../config/api/utilities";
import { Skeleton } from "@mantine/core";

const OffBanner = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanner = async () => {
      const res = await getData("get/offers/promotional");
      if (res && res.offers?.length > 0) {
        setImages(res.offers);
      }
      setLoading(false);
    };
    fetchBanner();
  }, []);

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
          slidesToShow: 2,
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
    ],
  };


  const handleNavigate = (im) => {
    if (im.action_url) {
      window.open(im.action_url);
    }
    console.log({title:im.title, desc:im.description,type:im.type });
  }
  return (
    <>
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
              <div onClick={() => handleNavigate(b_img)} className="px-2" key={index}>
                <img
                  src={AppUrl + "/" + images[0].image_url}
                  alt={`Image ${images[0].id}`}
                  className="w-full h-auto object-cover rounded-md"
                />
              </div>
            ))
            : images.map((b_img) => (
              <div onClick={() => handleNavigate(b_img)} className={b_img.action_url ? 'cursor-pointer px-2':'px-2'} key={b_img.id}>
                <img
                  src={AppUrl + "/" + b_img.image_url}
                  alt={`Image ${b_img.id}`}
                  className="w-full h-auto object-cover rounded-md"
                />
              </div>
            ))}
        </Slider>
      )}
    </>
  );
};

export default OffBanner;

