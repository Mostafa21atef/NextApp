"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaShoppingCart, FaHeart } from "react-icons/fa";

interface ProductDetailsProps {
  product: {
    name: string;
    category: string;
    price: number;
    oldPrice?: number;
    description: string;
    typeOptions: string[];
    sizeOptions: string[];
    colors: { name: string; color: string }[];
    images: string[];
    thumbnails: string[];
  };
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [selectedType, setSelectedType] = useState(product.typeOptions[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizeOptions[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].color);
  const [quantity, setQuantity] = useState(1);

  const nextImage = () => {
    setMainImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setMainImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

 return (
  <div className=" p-4 md:p-10 bg-white text-black w-3/4 mx-auto">
   <div className="bg-[#ECECEC66] mx-auto p-2 my-3 w-full sm:w-3/4">
  <p className="text-black text-sm mb-4">
    Home &gt; {product.category} &gt; Product Details
  </p>
</div>


    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Images */}
      <div className="relative">
        <div className="relative w-full h-[400px] md:h-[500px]">
          <Image
            src={product.images[mainImageIndex]}
            alt="Product Image"
            fill
            className="object-contain rounded-lg"
          />
          <button
            onClick={prevImage}
            className="absolute top-1/2 -left-3 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={nextImage}
            className="absolute top-1/2 -right-3 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center gap-3 mt-4">
  {product.thumbnails.map((thumb, idx) => (
    <div
      key={idx}
      onClick={() => setMainImageIndex(idx)}
      className={`p-1 cursor-pointer rounded-lg ${
        idx === mainImageIndex ? "border-2 border-black" : ""
      }`}
    >
      <Image
        src={thumb}
        alt="Thumbnail"
        width={40}
        height={40}
        className="object-cover rounded-lg"
      />
    </div>
  ))}
</div>

      </div>

      {/* Product Info */}
      <div>
        <div className="flex justify-between">
          <p className="text-[#BE968E] text-sm border-2 rounded-full flex justify-center items-center p-2">{product.typeOptions[0]}</p>
          <div className="flex gap-2 items-center justify-end">
            <button className="p-2 border rounded hover:bg-gray-100 text-[#BE968E]">
              <FaShoppingCart />
            </button>
            <button className="p-2 border rounded hover:bg-gray-100 text-[#BE968E]">
              <FaHeart />
            </button>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold mt-1 text-black">{product.name}</h1>
        <div className="flex items-center gap-2 my-2">
          <span className="text-xl font-bold text-black">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-gray-500 line-through">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <p className="text-black mb-4">{product.description}</p>

        {/* Type & Size */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <select
            className="border border-gray-300 p-2 rounded text-black"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            {product.typeOptions.map((type) => (
              <option key={type} value={type} className="text-black">{type}</option>
            ))}
          </select>

          <select
            className="border border-gray-300 p-2 rounded text-black"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
          >
            {product.sizeOptions.map((size) => (
              <option key={size} value={size} className="text-black">{size}</option>
            ))}
          </select>
        </div>

        {/* Colors */}
        <div className="mb-4">
          <p className="font-semibold mb-2 text-black">Colors</p>
          <div className="flex gap-2">
            {product.colors.map((color) => (
              <div
                key={color.name}
                onClick={() => setSelectedColor(color.color)}
                className={`w-6 h-6 rounded-full border cursor-pointer ${
                  selectedColor === color.color ? "border-black" : "border-gray-300"
                }`}
                style={{ backgroundColor: color.color }}
                title={color.name}
              ></div>
            ))}
          </div>
        </div>

        <p className="my-5 text-black">Quantity (300$ For Piece)</p>

        {/* Quantity & Add to Cart */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-300 rounded">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 text-black"
              >
                -
              </button>
              <span className="px-4 text-black">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 text-black"
              >
                +
              </button>
            </div>

            <span className="font-bold text-black">${(product.price * quantity).toFixed(2)}</span>
          </div>

          <div>
            <button className="bg-[#BE968E] text-white py-2 px-4 rounded font-semibold flex items-center justify-center gap-2">
              Add to Cart <FaShoppingCart />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);



}
