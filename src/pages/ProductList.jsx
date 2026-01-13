import React from "react";
import icons from "../assets/Frame 2.png";
import pr1 from "../assets/pr1.png";
import pr2 from "../assets/pr2.png";

// ОФФЕРЫ — заглушки, ты заменишь
import aquaPerfume from "../assets/aqua.png";
import angelPerfume from "../assets/angel.png";
import { FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";


const images = [pr1, pr2];

const products = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  name: "Luxurious Elixir",
  price: "$230.00",
  volume: "100ml",
  rating: 5,
  image: images[i % images.length],
}));

const ProductList = () => {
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
      <p className="text-xs text-gray-500 mb-6">
        Home / <span className="text-gray-300">Products</span>
      </p>

      {/* TITLE */}
      <h2 className="text-center text-3xl tracking-[0.25em] mb-14">
        <span className="text-[#c9a24d]">Best Selling</span> Products
      </h2>

      {/* FILTERS */}
      <div className="flex justify-between items-center mb-16 text-xs">
        <div className="flex gap-6">
          {["Collections", "Fragrance Families", "Gender", "Occasion"].map(
            (item) => (
              <select
                key={item}
                className="bg-transparent border border-gray-700 px-4 py-2 uppercase tracking-widest
                text-gray-300 transition hover:border-[#c9a24d]"
              >
                <option>{item}</option>
              </select>
            )
          )}
        </div>

        <select className="bg-transparent border border-gray-700 px-4 py-2 uppercase tracking-widest text-gray-300 transition hover:border-[#c9a24d]">
          <option>Sort by</option>
        </select>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-4 gap-x-10 gap-y-20 pb-32">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-gradient-to-b from-[#111] to-black
            border border-[#1f1f1f]
            px-6 py-10 text-center
            transition-all duration-500
            hover:-translate-y-4
            hover:border-[#c9a24d]
            hover:shadow-[0_25px_80px_rgba(201,162,77,0.18)]"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-56 mx-auto mb-8 object-contain transition duration-500 group-hover:scale-105"
            />

            <h3 className="text-sm tracking-wide mb-3">
              {product.name}
            </h3>

            <div className="flex justify-center gap-1 text-[#c9a24d] text-xs mb-2">
              {"★".repeat(product.rating)}
            </div>

            <p className="text-sm text-gray-300">
              {product.price}
              <span className="text-gray-500"> / {product.volume}</span>
            </p>
          </div>
        ))}
      </div>

      {/* SPECIAL OFFERS */}
      <section className="bg-black text-white py-24 -mx-20 px-20">
        <h2 className="text-center text-sm tracking-[0.35em] mb-20 uppercase">
          Special Offers
        </h2>

        {/* OFFER 1 */}
        <div className="grid grid-cols-2 items-center mb-24">
          <div className="flex justify-center">
            <img src={aquaPerfume} alt="Aqua Serenity" className="max-w-[420px]" />
          </div>

          <div className="pr-24">
            <p className="text-sm text-gray-300 mb-4">
              Limited Time Offer: <span className="text-white">20% OFF</span> on
              Aqua Serenity Perfume!
            </p>

            <h3 className="text-2xl mb-2">Aqua Serenity</h3>

            <p className="text-sm text-[#4ecdc4] mb-6">
              Embrace the Tranquil Tides
            </p>

            <p className="text-xs text-gray-400 max-w-md mb-8">
              Immerse yourself in the calming essence of Aqua Serenity, a
              captivating fragrance that evokes the serenity of water.
            </p>

            <button className="border border-gray-500 px-6 py-2 text-xs uppercase tracking-widest hover:border-white">
              Learn More
            </button>
          </div>
        </div>

        {/* OFFER 2 */}
        <div
  className="grid grid-cols-[45%_55%] h-[420px] items-center"
  style={{
    background:
      "radial-gradient(circle at left, rgba(140,80,30,0.35), transparent 60%), linear-gradient(to right, #120804 0%, #050302 55%, #000 100%)",
  }}
>
  {/* TEXT */}
  <div className="pl-20 max-w-[420px]">
    <p className="text-sm text-gray-300 mb-8">
      Limited Time Offer: <span className="text-white">25% OFF</span> on Golden
      Angel Perfume!
    </p>

    <h3 className="text-3xl mb-2 font-light">Golden Angel</h3>

    <p className="text-sm text-[#d6a04d] mb-6">
      Unleash Your Divine Glow
    </p>

    <p className="text-xs text-gray-400 leading-relaxed mb-10">
      Indulge in the divine allure of Golden Angel, a fragrance that embodies
      celestial elegance and radiance.
    </p>

    <button className="border border-gray-500 px-5 py-1.5 text-[10px] uppercase tracking-[0.25em] rounded-full">
      Know More
    </button>
  </div>

  {/* IMAGE */}
  <div className="h-full flex items-center justify-end pr-10 overflow-hidden">
    <img
      src={angelPerfume}
      alt="Golden Angel"
      className="h-[110%] object-contain"
    />
  </div>
</div>

      </section>
      {/* FOOTER */}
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

export default ProductList;
