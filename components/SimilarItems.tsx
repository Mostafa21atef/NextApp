"use client";
import { FaStar } from "react-icons/fa";

import Image from "next/image";
import { useState } from "react";
import {
  FaHeart,
  FaShoppingBag,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

type Item = {
  id: number;
  title: string;
  description?: string;
  category: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice?: number;
  discount?: string;
  img: string;
  colors: string[];
};


const items: Item[] = [
  { 
    id: 1, 
    title: "Item 1", 
    description: "Elegant long dress suitable for evening events and special occasions.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    oldPrice: 1200,
    discount: "25% OFF", 
    img: "/img/item1.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 2, 
    title: "Item 2",
    description: "Comfortable daily dress with a soft fabric and modern design.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910,
    price: 900, 
    img: "/img/item2.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"],
    discount: "25% OFF" 
  },
  { 
    id: 3, 
    title: "Item 3",
    description: "Premium classic dress perfect for formal events and parties.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    oldPrice: 1500,
    discount: "25% OFF", 
    img: "/img/item3.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 4, 
    title: "Item 4",
    description: "Lightweight summer dress with a breathable fabric.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    img: "/img/item4.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 5, 
    title: "Item 5",
    description: "Trendy dress designed for casual outings and meet-ups.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    img: "/img/item5.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 6, 
    title: "Item 6",
    description: "Luxury dress featuring a premium texture and elegant fit.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    oldPrice: 1600,
    discount: "25% OFF", 
    img: "/img/item6.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 7, 
    title: "Item 7",
    description: "Classic dress with a comfortable cut for everyday use.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    img: "/img/item7.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
  { 
    id: 8, 
    title: "Item 8",
    description: "Soft elegant dress ideal for warm weather and daily wear.",
    category: "Dresses", 
    rating: 4.5, 
    reviews: 2910, 
    price: 900,
    img: "/img/item8.jpg", 
    colors: ["#BE968E", "#000", "#ECECEC66"] 
  },
];


const ITEMS_PER_VIEW = 4;

export default function SimilarItems() {
  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + ITEMS_PER_VIEW >= items.length ? 0 : prev + ITEMS_PER_VIEW
    );
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev - ITEMS_PER_VIEW < 0
        ? items.length - ITEMS_PER_VIEW
        : prev - ITEMS_PER_VIEW
    );
  };

  const visibleItems = items.slice(
    startIndex,
    startIndex + ITEMS_PER_VIEW
  );

  return (
    <section className="mt-10 w-3/4 mx-auto">
      {/* Title */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-black">Similar Items</h2>
        <span className="block w-8 h-1 bg-rose-400 mt-2 rounded"></span>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 hover:shadow-md transition"
          >
            <div className="relative">
              {item.discount && (
                <span className="absolute top-2 left-2 text-xs bg-white px-2 py-1 rounded">
                  {item.discount}
                </span>
              )}

              <div className="absolute top-2 right-2 flex gap-2">
                <button className="w-8 h-8 border rounded-full flex items-center justify-center">
                  <FaShoppingBag size={14} />
                </button>
                <button className="w-8 h-8 border rounded-full flex items-center justify-center">
                  <FaHeart size={14} />
                </button>
              </div>
<div className="relative w-full h-64 overflow-hidden rounded-lg bg-gray-100">

  {/* Overlay */}
  <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between">

    {/* Discount (لو موجود) */}
    {item.discount && (
      <span className="text-xs bg-white px-2 py-1 rounded font-medium text-[#BE968E]">
        {item.discount}
      </span>
    )}

    {/* Icons (دائمًا موجودة) */}
    <div className="flex gap-2 ml-auto text-[#BE968E]">
      <button className="w-8 h-8 bg-white border rounded-full flex items-center justify-center">
        <FaShoppingBag size={14} />
      </button>
      <button className="w-8 h-8 bg-white border rounded-full flex items-center justify-center">
        <FaHeart size={14} />
      </button>
    </div>

  </div>

  <Image
    src={item.img}
    alt={item.title}
    fill
    className="object-cover"
  />
</div>



            </div>

           <div className="flex items-center justify-between mt-2">
  <p className="text-xs text-black">
    {item.category}
  </p>

  <div className="flex items-center gap-1 text-xs text-black">
    <FaStar className="text-[#BE968E]" /> {item.rating}
    <span className="text-gray-400">({item.reviews})</span>
  </div>
</div>


            <h3 className="text-sm font-medium line-clamp-2 text-black my-2">
              {item.description}
            </h3>

           <div className="flex justify-between mt-2">
             <div className="flex gap-2 justify-center items-center">
  <span className="font-semibold text-black">
    AED {item.price}
  </span>

  {item.oldPrice && (
    <span className="text-xs text-gray-400 line-through">
      AED {item.oldPrice}
    </span>
  )}
</div>


            <div className="flex gap-2">
              {item.colors.map((c, i) => (
                <span
                  key={i}
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
           </div>

           
          </div>
        ))}
      </div>

    
      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border flex items-center justify-center bg-gray-300 text-black border-0"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-[#BE968E] text-white flex items-center justify-center"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
