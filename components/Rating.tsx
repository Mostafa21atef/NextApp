"use client";

import React from "react";
import { FaStar } from "react-icons/fa";
import { FaComment } from "react-icons/fa";
interface RatingProps {
  rating: number; // متوسط التقييم 0-5
  totalReviews: number; // العدد الكلي للتقييمات
  distribution: { star: number; percent: number }[]; // توزيع النجوم
}

export default function Rating({ rating, totalReviews, distribution }: RatingProps) {
  return (
   <div className="flex flex-col md:flex-row items-center justify-center gap-6 bg-white p-6 rounded shadow-md w-3/4 mx-auto">

  <div className="flex items-center gap-2">
  <span className="text-5xl font-bold text-black">{rating.toFixed(1)}</span>
  <span className="text-gray-500 text-xl">/5</span>
</div>



  <div className="flex-1 w-full">
    {distribution.map((item) => (
      <div key={item.star} className="flex items-center gap-2 mb-2">
        <div className="flex items-center w-12 text-sm text-gray-700">
          <FaStar className="text-[#BE968E] mr-1" /> {item.star}
        </div>

        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-2 bg-[#BE968E] rounded-full"
            style={{ width: `${item.percent}%` }}
          ></div>
        </div>

        <span className="w-10 text-sm text-gray-500 text-right">%{item.percent}</span>
      </div>
    ))}
  </div>


  <div className="flex flex-col items-center gap-2">
    <span className="text-gray-500 text-sm">Total Reviews</span>
    <span className="text-xl font-bold text-black">{totalReviews.toLocaleString()}</span>
   <button className="flex items-center gap-2 bg-[#BE968E] text-white px-4 py-2 rounded font-semibold hover:bg-[#a87f79]">
  
  Add Comment

  <FaComment />
</button>
  </div>
</div>

  );
}
