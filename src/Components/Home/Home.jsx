import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <Image
        src="https://emilly-store1.myshopify.com/cdn/shop/files/Elect-slider.jpg?v=1721990445&width=1500"
        alt="hero background"
        fill
        priority
        style={{ objectFit: "cover" }}
        className="brightness-90"
      />

      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 "></div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white">
        <h3 className="text-xl md:text-2xl font-light text-gray-200 animate-fadeIn">
          Get Up to <span className="text-blue-400 font-semibold">20% OFF</span>
        </h3>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mt-4 animate-slideUp">
          It’s all about the <br /> perfect <span className="text-blue-400">sound</span>
        </h1>

        <button className="mt-8 w-fit px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white text-lg font-medium rounded-full shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Home;
