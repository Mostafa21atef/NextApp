"use client";

interface ProductHeaderProps {
  bgImage: string; 
}

export default function ProductDetails({ bgImage }: ProductHeaderProps) {
  return (
    <div
      className="w-full h-[300px] md:h-[400px] relative flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
    
      <div className="absolute inset-0 bg-black/30"></div>

   
      <h1 className="relative text-white text-4xl md:text-6xl font-bold text-center uppercase tracking-widest">
        <span className="relative z-10">Product Details</span>
   
        <span className="absolute left-0 top-0  text-white/20 z-0 font-extrabold select-none">
          Product Details
        </span>
      </h1>
    </div>
  );
}
