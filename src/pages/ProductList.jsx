import React from "react";

const products = [
  {
    id: 1,
    name: "Luxurious Elixir Rouge",
    price: "$220.00",
    volume: "100ml",
    rating: 5,
    image: "/img1.png",
  },
  {
    id: 2,
    name: "The Golden Legacy",
    price: "$180.00",
    volume: "90ml",
    rating: 4,
    image: "/img2.png",
  },
  // добавишь остальные сама
];

const ProductList = () => {
  return (
    <div className="min-h-screen bg-black text-white px-16">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between py-6">
        <div className="text-xl font-semibold tracking-wide text-amber-400">
          Local Face
        </div>

        <ul className="flex gap-8 text-sm uppercase tracking-wider">
          <li className="hover:text-amber-400 cursor-pointer">Home</li>
          <li className="hover:text-amber-400 cursor-pointer">Shop</li>
          <li className="hover:text-amber-400 cursor-pointer">About us</li>
          <li className="hover:text-amber-400 cursor-pointer">Services</li>
          <li className="hover:text-amber-400 cursor-pointer">Blog</li>
        </ul>

        <div className="flex gap-4">
          {/* иконки сама подставишь */}
          <div className="w-5 h-5 bg-gray-600 rounded-full" />
          <div className="w-5 h-5 bg-gray-600 rounded-full" />
          <div className="w-5 h-5 bg-gray-600 rounded-full" />
        </div>
      </nav>

      {/* BREADCRUMB */}
      <div className="text-sm text-gray-400 mb-6">
        Home / <span className="text-white">Products</span>
      </div>

      {/* TITLE */}
      <h1 className="text-center text-3xl font-light tracking-wide mb-10">
        <span className="text-amber-400">Best Selling</span> Products
      </h1>

      {/* FILTERS */}
      <div className="flex justify-between items-center mb-10 text-sm">
        <div className="flex gap-6">
          <select className="bg-black border border-gray-700 px-4 py-2">
            <option>Collections</option>
          </select>
          <select className="bg-black border border-gray-700 px-4 py-2">
            <option>Fragrance Families</option>
          </select>
          <select className="bg-black border border-gray-700 px-4 py-2">
            <option>Gender</option>
          </select>
          <select className="bg-black border border-gray-700 px-4 py-2">
            <option>Occasion</option>
          </select>
        </div>

        <select className="bg-black border border-gray-700 px-4 py-2">
          <option>Sort by</option>
        </select>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-4 gap-8 pb-20">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gradient-to-b from-neutral-900 to-black p-6 text-center border border-neutral-800"
          >
            <img
              src={product.image}
              alt={product.name}
              className="mx-auto mb-6 h-52 object-contain"
            />

            <h3 className="text-sm tracking-wide mb-2">
              {product.name}
            </h3>

            {/* RATING */}
            <div className="flex justify-center gap-1 text-amber-400 text-xs mb-2">
              {"★".repeat(product.rating)}
              {"☆".repeat(5 - product.rating)}
            </div>

            <div className="text-sm text-gray-300">
              {product.price} <span className="text-gray-500">/ {product.volume}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
