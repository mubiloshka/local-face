import React from "react";
import icons from "../assets/Frame 2.png";
import bottle from "../assets/pr1.png";
import pr2 from "../assets/pr2.png";
import ReviewsSection from "../components/ReviewsSection";

const ProductDetail = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-20">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between py-8">
        <h1 className="text-lg tracking-[0.3em] text-[#c9a24d] uppercase">
          Local Face
        </h1>

        <ul className="flex gap-10 text-xs tracking-[0.25em] uppercase">
          {["Home", "Shop", "About Us", "Services", "Blog"].map((item) => (
            <li
              key={item}
              className="cursor-pointer transition hover:text-[#c9a24d]"
            >
              {item}
            </li>
          ))}
        </ul>

        <img src={icons} alt="icons" />
      </nav>

      {/* BREADCRUMB */}
      <p className="text-xs text-gray-500 mb-16">
        Home / Products / <span className="text-gray-300">Luxurious Elixir</span>
      </p>

      {/* MAIN */}
      <div className="grid grid-cols-2 gap-24 mb-40 items-start">

        {/* IMAGE */}
        <div className="flex justify-center">
          <img src={bottle} alt="Luxurious Elixir" className="h-[520px]" />
        </div>

        {/* INFO */}
        <div>
          <h2 className="text-3xl mb-4">Luxurious Elixir</h2>

          <p className="text-xs text-gray-400 max-w-md leading-relaxed mb-6">
            Step into a world of unparalleled opulence with Luxurious Elixir,
            an exquisite fragrance that weaves an enchanting symphony of gold
            and amber.
          </p>

          <div className="flex gap-1 text-[#c9a24d] text-sm mb-8">
            ★★★★★
          </div>

          <p className="text-[#c9a24d] text-lg mb-6">$250.00</p>

          <div className="flex items-center gap-6 mb-10">
            <div className="flex border border-gray-700">
              <button className="px-3 py-1">-</button>
              <span className="px-4 text-sm">1</span>
              <button className="px-3 py-1">+</button>
            </div>

            <span className="text-xs text-gray-400 cursor-pointer hover:text-[#c9a24d]">
              Wishlist ♡
            </span>
          </div>

          <button className="border border-gray-500 px-16 py-2 text-xs uppercase tracking-[0.25em] hover:border-[#c9a24d] hover:text-[#c9a24d] transition">
            Add to Bag
          </button>
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="max-w-4xl mb-24">
        <h3 className="text-sm tracking-[0.3em] uppercase mb-6">
          Product Details
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed">
          Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues. From the first spritz to the lingering dry-down, Luxurious Elixir promises an intoxicating experience that embodies the essence of lavish indulgence.
        </p>
      </div>

      {/* THE GOLDEN OVERTURE */}
      <div className="max-w-4xl mb-24">
        <h3 className="text-sm tracking-[0.3em] uppercase mb-6">
          The Golden Overture
        </h3>

        <p className="text-xs text-gray-400 leading-relaxed">
          Luxurious Elixir opens with a grand flourish of radiant citrus and sun-kissed fruits, reminiscent of golden rays caressing your senses. The opulent heart unfolds with a bouquet of velvety roses and rare blooms, their essence radiating with the allure of gilded petals. As the fragrance settles, a sumptuous blend of warm amber, creamy vanilla, and smooth sandalwood evokes a sense of ultimate luxury and refinement.
        </p>
      </div>

      <div className="mb-24">
        <h3 className="text-sm tracking-[0.3em] uppercase mb-16">
          Key Notes
        </h3>

        <div className="grid grid-cols-3 gap-20 text-center">
    
          
        </div>
      </div>
    <ReviewsSection/>
    </div>
  );
};

export default ProductDetail;
