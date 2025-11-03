import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* Product Image */}
      <div className="w-full h-64 relative mb-4 overflow-hidden rounded-xl">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Info */}
      <h3 className="font-semibold text-xl text-gray-800">{product.name}</h3>
      <p className="text-gray-500 text-sm mt-2 line-clamp-2">
        {product.description}
      </p>

      {/* Price & Rating */}
      <div className="flex items-center justify-center gap-3 mt-4">
        <span className="text-xl font-bold text-blue-600">
          ${product.price.toFixed(2)}
        </span>
        <div className="flex items-center text-yellow-500">
          <FaStar />
          <span className="ml-1 text-gray-700 text-sm">
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Button */}
      <button className="mt-5 bg-blue-600 text-white py-2 px-6 rounded-full text-sm font-semibold hover:bg-blue-700 transition">
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
