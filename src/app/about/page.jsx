"use client";
import React from "react";
import Image from "next/image";

const AboutPage = () => {
  const teamMembers = [
    { name: "Alice", img: "/images/team1.jpg" },
    { name: "Bob", img: "/images/team2.jpg" },
    { name: "Charlie", img: "/images/team3.jpg" },
    { name: "Diana", img: "/images/team4.jpg" },
  ];

  return (
    <div className="bg-[#C8D9DF] min-h-screen">

      {/* Hero Section */}
      <div className="w-full py-20 flex flex-col items-center justify-center relative">
        <Image
          src="/images/hero.jpg"
          alt="Hero Image"
          fill
          className="object-cover rounded-b-3xl opacity-40"
        />
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 text-center relative z-10">
          About TRO
        </h1>
        <p className="text-gray-700 mt-4 text-lg md:text-xl max-w-2xl text-center relative z-10">
          Delivering premium products and exceptional service to our customers worldwide.
        </p>
      </div>

      {/* Who We Are */}
      <section className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 relative h-64 md:h-80">
          <Image
            src="/public/about-us-1.jpg"
            alt="About Image"
            width={200}
            height={100}
            className="rounded-2xl object-cover"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
           TRO is an innovative eCommerce platform focusing on high-quality products, customer satisfaction, and sustainable practices. We aim to provide a seamless and enjoyable shopping experience for everyone.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our team is dedicated to delivering excellence in every aspect of our business, from sourcing products to customer service.
          </p>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="p-6 rounded-2xl shadow-lg bg-[#B0CDD5] hover:shadow-xl transition">
            <h3 className="text-3xl font-bold text-gray-800">10+</h3>
            <p className="text-gray-700 mt-2">Years of Experience</p>
          </div>
          <div className="p-6 rounded-2xl shadow-lg bg-[#B0CDD5] hover:shadow-xl transition">
            <h3 className="text-3xl font-bold text-gray-800">1000+</h3>
            <p className="text-gray-700 mt-2">Products Sold</p>
          </div>
          <div className="p-6 rounded-2xl shadow-lg bg-[#B0CDD5] hover:shadow-xl transition">
            <h3 className="text-3xl font-bold text-gray-800">500+</h3>
            <p className="text-gray-700 mt-2">Happy Customers</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-[#B0CDD5] rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition transform"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden mb-4 relative">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
              <p className="text-gray-700 text-sm mt-1">Team Member</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
