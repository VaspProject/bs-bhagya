import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import MasterLayout from "../layouts/MasterLayout";
import HomeSearch from "../components/navs/HomeSearch";
import OffBanner from "../components/OffBanner";
import WhyChooseUs from "../components/WhyChooseUs";
import PopularRoutes from "../components/PopularRoutes";
import Faq from "../components/Faq";
import HeroSlider from "../components/HeroSlider";

const Home = () => {

  return (
    <MasterLayout>
      <Helmet>
        <title>Carebus - Your one stop bus application</title>
        <meta
          name="description"
          content="Check our luxurious buses in minimum fare"
        />
      </Helmet>
      <div className="text-3xl text-red-500">
        <HeroSlider/>
        <HomeSearch />
        <section className="py-10">
          <div className="mx-4 md:mx-8">
            <h2 className="text-xl md:text-3xl font-bold text-gray-700 text-left md:mb-8">
              Exclusive Offers
            </h2>
            <OffBanner />
          </div>
        </section>
        <WhyChooseUs />
        <PopularRoutes />
        <Faq />
      </div>
    </MasterLayout>
  );
};

export default Home;
