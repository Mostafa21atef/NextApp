import Navbar from "@/components/Navbar";
import ProductHeader from "@/components/ProductHeader";
import ProductDetails from "@/components/ProductDetails";
import Rating from "@/components/Rating";
import ReviewsList from "@/components/Reviews/ReviewsList";
import { Review } from "@/components/Reviews/types";
import type { NextPage } from "next";
import SimilarItems from "@/components/SimilarItems";
import Footer from "@/components/Footer";


export default function Page() {
  const productData = {
    name: "J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue",
    category: "Our Category",
    price: 300,
    oldPrice: 360,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    typeOptions: ["Cotton", "Polyester"],
    sizeOptions: ["S", "M", "L", "XL", "2XL"],
    colors: [
      { name: "Red", color: "#FF0000" },
      { name: "Blue", color: "#B0C4DE" },
      { name: "Beige", color: "#D2B48C" },
      { name: "Light Blue", color: "#ADD8E6" },
      { name: "Gray", color: "#808080" },
    ],
    images: [
      "/img/product1.jpg",
      "/img/product2.jpg",
      "/img/product3.jpg",
    ],
    thumbnails: [
      "/img/product1 - thumb.jpg",
      "/img/product2 - thumb.jpg",
      "/img/product3 - thumb.jpg",
    ],
  };

  const reviewsData: Review[] = [
    {
      id: 1,
      name: "Alex Daewn",
      rating: 4,
      time: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit...",
    },
    {
      id: 2,
      name: "Alex Daewn",
      rating: 4,
      time: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit...",
    },
    {
      id: 3,
      name: "Alex Daewn",
      rating: 4,
      time: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit...",
    },
    {
      id: 4,
      name: "Alex Daewn",
      rating: 4,
      time: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit...",
    },
  ];

  return (
    <>
      <Navbar />

      <ProductHeader bgImage="/img/background.jpg" />

      <ProductDetails product={productData} />

      <Rating
        rating={4.5}
        totalReviews={3000}
        distribution={[
          { star: 5, percent: 67 },
          { star: 4, percent: 15 },
          { star: 3, percent: 6 },
          { star: 2, percent: 3 },
          { star: 1, percent: 9 },
        ]}
      />

      <ReviewsList reviews={reviewsData} />

    
      <main className="container mx-auto px-4">
     
      
      <SimilarItems />

    </main>
     <Footer />
    </>
  );
}
