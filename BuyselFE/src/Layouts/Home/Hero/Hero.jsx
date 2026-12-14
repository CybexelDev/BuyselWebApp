
import React, { useEffect, useState } from "react";
import './hero.css';
import logo from '../../../assets/images/logo/logo.png';
import line from '../../../assets/images/header/line.png';
import { ArrowUpRight } from 'lucide-react';
import { ArrowRight, ChevronRight, ChevronLeft } from "lucide-react";
import img from "../../../assets/images/carousel/he.webp";
import img2 from "../../../assets/images/carousel/he2.webp";
import img3 from "../../../assets/images/carousel/he3.webp";
import Navbar from "../../../Components/Navbar/Navbar";
import ButtonHead from "../../../Components/ButtonHead/ButtonHead";

const Hero = () => {
   const images = [img, img2, img3];


useEffect(() => {
  // Preload the first hero image with high priority
  const heroImage = new Image();
  heroImage.fetchPriority = "high";
  heroImage.src = img;

  // Preload the other carousel images
  const secondImage = new Image();
  secondImage.src = img2;

  const thirdImage = new Image();
  thirdImage.src = img3;
}, []);



const [visitors, setVisitors] = useState(() => {
    const saved = localStorage.getItem('visitors');
    return saved ? Number(saved) : 1200000;
  });

useEffect(() => {
  const interval = setInterval(() => {
    const change = Math.floor(Math.random() * 10) + 1; // always 1 to 10

    setVisitors((prev) => prev + change);
  }, 5000);

  return () => clearInterval(interval);
}, []);

  // Save every time visitors changes
  useEffect(() => {
    localStorage.setItem('visitors', visitors);
  }, [visitors]);
  
  // const images = [img, img2, img3];
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className='md:p-5 p-2 relative'>
      <Navbar />

      <div className="footer-cta-container overflow-hidden">
        <div class="footer-cta-logo-container ">
          <div className='flex items-center justify-center'>
            <img src={logo} alt="logo" className=" w-[100px] " />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-1 md:gap-0 mt-[20px] md:mt-[-20px]">

          <div className="w-full h-[50%] lg:h-[50vh] hidden lg:block lg:w-[37%]  pl-5" style={{
            backgroundImage: `url(${line})`,
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}>
            <div className="flex flex-col justify-center h-full gap-4 text-center md:text-left"  >
              <p className="md:text-[25px] text-[28px] instrument-sans font-bold ">Start Your<br />Real-<span className="text-[#b8b8b8]">Estate</span>Journey Today!</p>
              <p className="md:text-[13px] text-[15px] text-[#000000] md:max-w-[400px] host-grotesk">Discover lands, homes, commercial buildings, hotels, malls and investment properties — all verified and listed by genuine owners and trusted agents.</p>
              <div className="flex justify-center md:justify-start ">
                <ButtonHead text={"Explore Properties"} />
              </div>
            </div>
          </div>

          <div className="relative w-full lg:w-[63%] h-[35vh] lg:h-[65vh] overflow-hidden transition-all duration-700"
            style={{
              backgroundImage: `url(${images[current]})`,
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute inset-0" />
<div className="absolute bottom-17 right-6 z-20 hidden lg:flex gap-3">
  <button
    onClick={prevSlide}
    className="bg-white/80 hover:bg-white text-black w-9 h-9 rounded-full flex items-center justify-center text-2xl transition cursor-pointer"
  >
    <ChevronLeft className="w-3 h-3 sm:w-5 sm:h-5" />
  </button>
  <button
    onClick={nextSlide}
    className="bg-white/80 hover:bg-white text-black w-9 h-9 rounded-full flex items-center justify-center text-2xl transition cursor-pointer"
  >
    <ChevronRight className="w-3 h-3 sm:w-6 sm:h-5" />
  </button>
</div>
          </div>

        </div>
      </div>
      <div className="flex md:gap-5 gap-2 md:pr-5 pr-2 absolute mb-[-80px] sm:mb-5 left-8 bottom-[80px] z-10">
        <div className="">
  <p className="text-[18px] sm:text-[20px] md:text-[23px] font-semibold instrument-sans">5,000+</p>
  <p className="instrument-sans text-[12px] sm:text-[14px] md:text-[16px]">Verified Listings</p>
</div>
<div className="count">
  <p className="text-[18px] sm:text-[20px] md:text-[23px] font-semibold instrument-sans">10,000+</p>
  <p className="instrument-sans text-[12px] sm:text-[14px] md:text-[16px]">Happy Clients</p>
</div>
<div className="count">
  <p className="font-semibold text-[18px] sm:text-[20px] md:text-[23px] instrument-sans">
    {visitors.toLocaleString('en-IN')}+
  </p>
  <p className="instrument-sans text-[12px] sm:text-[14px] md:text-[16px]">Site Visitors</p>
</div>
      </div>

    </div>
  )
}

export default Hero
