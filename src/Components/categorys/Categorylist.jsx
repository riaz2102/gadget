"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/data/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Error loading categories:", err));
  }, []);

  return (
    <div className="p-10 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">
        🔌 Gadget Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {categories?.map((category) => (
          <div
            key={category.id}
            className="group relative bg-white shadow-md rounded-2xl p-6 flex flex-col items-center justify-between hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-in-out border border-transparent hover:border-blue-200"
          >
            <div className="flex flex-col items-center">
              <div className="overflow-hidden rounded-xl mb-4">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={150}
                  height={150}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-xl text-gray-800 text-center mb-2">
                {category.name}
              </h3>
              <p className="text-gray-500 text-sm text-center mb-4">
                {category.description}
              </p>
            </div>

            <button className="px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors duration-300">
              Explore Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
