import React from "react";
import pr1 from "../assets/pr1.png";
import pr2 from "../assets/pr2.png";

import { FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const ReviewsSection = () => {
  return (
    <div className="bg-black text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-semibold text-orange-400 mb-12">
          Reviews
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          {/* Left: Rating bars */}
          <div className="space-y-4">
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="flex items-center gap-3">
                <span className="w-10 text-sm">{star} star</span>
                <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-orange-400 ${star === 5 ? "w-full" : "w-0"}`}
                  />
                </div>
                <span className="text-sm">{star === 5 ? "100%" : "0%"}</span>
              </div>
            ))}
          </div>

          {/* Center: Overall rating */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="flex gap-1 text-orange-400 text-xl mb-2">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <span key={i}>★</span>
                ))}
            </div>
            <p className="text-sm mb-1">5 out of 5</p>
            <p className="text-xs text-gray-400">
              98% of reviewers recommend this product
            </p>
            <p className="text-xs text-gray-400 mt-1">90 reviews</p>
            <button className="mt-3 text-xs underline">+ Add a Review</button>
          </div>

          <div />
        </div>

        {/* Reviews list */}
        <div className="space-y-10 mb-16">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold">
              J
            </div>
            <div>
              <div className="flex text-orange-400 mb-1">★★★★★</div>
              <p className="text-sm text-gray-300 max-w-3xl">
                Very lovely fragrance. Would recommend to individuals looking for a combination of sweetness and elegance in perfume. I like floral perfume, and this one is lovely. It’s not overpowering. Nice, pleasant scent. I am happy with purchase.
              </p>
              <p className="text-xs text-gray-500 mt-2">Jack Smith · June 03, 2023</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold">
              A
            </div>
            <div>
              <div className="flex text-orange-400 mb-1">★★★★★</div>
              <p className="text-sm text-gray-300 max-w-3xl">
                I like floral perfume, and this one is lovely. It’s not overpowering. Nice, pleasant scent. I am happy with purchase.
              </p>
              <p className="text-xs text-gray-500 mt-2">Ashley · January 05, 2023</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold">
              L
            </div>
            <div>
              <div className="flex text-orange-400 mb-1">★★★★★</div>
              <p className="text-sm text-gray-300 max-w-3xl">
                I tried a sample and fell in love with this fragrance so I had to buy my first bottle. This fragrance is my treat for me. It helps to create a good mood. During a stressful day really nice to stop a few moments and revisit the scent from my wrists. I really love the fact that it doesn’t take over the room. Some scents are so overpowering but not this one. Try it you just might really love it.
              </p>
              <p className="text-xs text-gray-500 mt-2">Lauri Jess · October 06, 2022</p>
            </div>
          </div>
        </div>

        <div className="text-center mb-24">
          <button className="px-6 py-2 border border-gray-600 rounded-md text-sm hover:border-orange-400">
            Load More
          </button>
        </div>

        <h2 className="text-center text-3xl font-semibold text-orange-400 mb-12">
          Discover More
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
  {[
    { title: "Luxurious Elixir Rough", price: "$220.00", img: pr1 },
    { title: "The Golden Legacy", price: "$160.00", img: pr2 },
    { title: "Luxurious Elixir", price: "$250.00", img: pr1 },
    { title: "Luxurious Golden Legacy", price: "$240.00", img: pr2 },
  ].map((item, i) => (
    <div
      key={i}
      className="bg-gradient-to-b from-[#111] to-black rounded-2xl pt-10 pb-6 px-6 text-center"
    >
      <div className="h-[260px] flex items-end justify-center mb-6">
        <img
          src={item.img}
          alt={item.title}
          className="h-[240px] object-contain"
        />
      </div>
      <h3 className="text-sm mb-2 text-gray-200">{item.title}</h3>
      <p className="text-xs text-orange-400">{item.price} · 100ml</p>
    </div>
  ))}
</div>

      </div>
      <footer className="bg-gradient-to-r from-black via-[#0a0a0a] to-black text-gray-400 -mx-20 px-20 pt-24 pb-8">
        <div className="grid grid-cols-5 gap-16 max-w-[1400px] mx-auto">
      
          {/* LEFT */}
          <div className="col-span-2">
            <h2 className="text-[#c9a24d] tracking-[0.35em] uppercase text-sm mb-6">
              Local Face
            </h2>
      
            <p className="text-xs uppercase tracking-widest mb-4">
              Subscribe to Our Newsletter:
            </p>
      
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              Receive Updates on New Arrivals and <br />
              Special Promotions!
            </p>
      
            <div className="flex mb-8 max-w-md">
              <input
                type="email"
                placeholder="Your email here"
                className="bg-[#0d0d0d] border border-gray-700 px-4 py-2 text-xs w-full outline-none"
              />
              <button className="bg-[#c9a24d] text-black px-5 text-xs uppercase tracking-widest">
                Submit
              </button>
            </div>
      
            <div className="flex gap-4 text-sm">
              {[FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram].map(
                (Icon, i) => (
                  <span
                    key={i}
                    className="w-9 h-9 flex items-center justify-center border border-gray-700 rounded-full
                    hover:border-[#c9a24d] hover:text-[#c9a24d] transition"
                  >
                    <Icon />
                  </span>
                )
              )}
            </div>
          </div>
      
          {/* COLUMNS */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-widest mb-6">
              Categories
            </h4>
            <ul className="space-y-3 text-xs">
              <li>Fashion</li>
              <li>Jewelry</li>
              <li>Sports</li>
              <li>Electronics</li>
              <li>Indoor</li>
            </ul>
          </div>
      
          <div>
            <h4 className="text-white text-xs uppercase tracking-widest mb-6">
              Shopping
            </h4>
            <ul className="space-y-3 text-xs">
              <li>Payments</li>
              <li>Delivery options</li>
              <li>Buyer protection</li>
            </ul>
          </div>
      
          <div>
            <h4 className="text-white text-xs uppercase tracking-widest mb-6">
              Customer Care
            </h4>
            <ul className="space-y-3 text-xs">
              <li>Help center</li>
              <li>Terms & Conditions</li>
              <li>Privacy policy</li>
              <li>Returns & refund</li>
              <li>Survey & feedback</li>
            </ul>
          </div>
        </div>
      
        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-20 pt-6 text-center text-[10px] tracking-widest uppercase text-gray-500">
          © 2023 Local Face Inc. All rights reserved
        </div>
      </footer>
    </div>
  );
};

export default ReviewsSection;
