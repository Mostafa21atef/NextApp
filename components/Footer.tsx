"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative mt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
       <Image
  src="/img/bg-footer.jpg"
  alt="Footer Background"
  fill
  className="object-cover object-top"
/>
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#433D34]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-semibold">TinyTales</span>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed">
              Ipsam in eos qui consequatur ab cum maxime.
              Soluta dolor quod ipsum in eos qui consequatur
              ab cum maxime. Soluta dolor quod.
            </p>
          </div>

          {/* Let Us Help */}
          <div>
            <h4 className="font-semibold mb-4">Let Us Help</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>My Account</li>
              <li>FAQs</li>
              <li>Categories</li>
              <li>All Products</li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-semibold mb-4">Policies</h4>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>Refund Policy</li>
              <li>About Us</li>
              <li>Cancellation Policy</li>
              <li>Terms and Conditions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Send Email */}
          <div>
            <h4 className="font-semibold mb-4">Send Email</h4>

           <div className="flex mb-6 w-full max-w-sm">
  <input
    type="email"
    placeholder="Email address"
    className="flex-1 px-4 py-3 text-sm text-black border border-gray-300 rounded-l-md focus:outline-none bg-white"
  />
  <button className="bg-[#BE968E] text-white px-6 py-3 text-sm font-medium rounded-r-md hover:opacity-90 transition">
    Send
  </button>
</div>


            <h5 className="font-semibold mb-3">Follow Us</h5>
            <div className="flex gap-4 text-lg">
              <FaFacebookF />
              <FaTwitter />
              <FaInstagram />
              <FaLinkedinIn />
              <FaWhatsapp />
              <FaTelegramPlane />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
