import React, { useState, useEffect } from "react";
import Footer from "../components/navs/Footer";
import Header from "../components/navs/Header";


const MasterLayout = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);

  
  useEffect(() => {
    const checkMobile = () => {
      const mobileCheck = /Mobi|Android|iPhone|iPad|iPod|Windows Phone|BlackBerry|BB10|Opera Mini/i.test(
        navigator.userAgent
      );
      setIsMobile(mobileCheck);
    };
    checkMobile();
  }, []);

  useEffect(() => {
    if (isMobile) {
      window.location.href = 'https://a.laksvrddhi.com';
    }
  }, [isMobile])
  

  return (
    <div>
      <Header isAuthenticated={true}/>
      {children}
      <Footer/>
    </div>
  );
};

export default MasterLayout;
