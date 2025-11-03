import Image from "next/image";
import React from "react";
import { IoIosContact, IoIosContacts } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import Link from "next/link";

const MainNavbar = () => {
  return (
    <div>
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between mt-6 ">
          <div className="relative w-[100px] h-[45]">
            <Image
              className=""
              src="https://emilly-store1.myshopify.com/cdn/shop/files/Electronic-logo.png?v=1723232743"
              fill
              alt="Logo"
            />
          </div>
          <div className=" ">
            <input
              className="border  w-[400] h-[48]  rounded"
              type="search"
              name=""
              id="search"
              placeholder=" Search Your Store"
            />
            <div >
              <p className="bg-blue-500 w-35 font-bold text-2xl px-8 py-2 translate-70 hover:bg-gray-700 text-white -translate-y-full">
                Search
              </p>
            </div>
          </div>
          <div className="flex gap-4 text-4xl">
            <IoIosContacts />
            <FaRegHeart />
            <FaCartPlus />
          </div>
        </div>
      </div>

      {/* Header section */}

      <div>
        <div>
          <div className="bg-blue-600 text-white">
            <div className="Container mx-auto flex justify-between items-center px-6 py-3">
              {/* Left side menu */}
              <div className="flex gap-12 px-16 py-2 font-semibold ">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/product">Products</Link>
                <Link href="blog">Blog</Link>
                <Link href="pages">Pages</Link>
              </div>

              {/* Right side contact */}
              <div className="flex items-center gap-6 font-semibold px-12 text-sm">
                <p>(123) 123 456 789</p>
                <p className="font-semibold cursor-pointer hover:underline">
                  MEGA SALE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainNavbar;
