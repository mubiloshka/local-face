import React from 'react';
import backabout from '../assets/backabout.png';
import absec from '../assets/absec.png';

export default function LuxuryPerfumeWebsite() {
  return (
    <div className="bg-black text-white min-h-screen">
     

      {/* About Us Section */}
      <section id="about" className="pt-32 pb-20 relative">
        <div className="absolute inset-0 opacity-30">
          <img 
            src={backabout} 
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8">About Us</h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            Local Face is dedicated to delivering the finest fragrances for every lifestyle. We are passionate about creating perfumes with intricate, fruit-forward, or deeply floral compositions. By blending traditional craftsmanship with innovative techniques, we offer scents that capture the essence of personal expression. Our commitment to quality ensures an unparalleled olfactory experience.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-20 bg-gradient-to-b from-black to-amber-950/10">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-6 text-amber-500">Our Story</h3>
          <p className="text-gray-300 text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            Local Face Perfumery was founded by a group of perfume enthusiasts with a shared vision to create a brand for naturally inclined scents. We sought inspiration beyond the ordinary bottle—we immersed ourselves in botanical gardens, artisan distilleries, and the diverse cultures that celebrate scent. Our journey led us through the traditional markets of Marrakech, the lavender fields of Provence, and the spice bazaars of India, to the heart and soul of different cultures through the art of perfumery.
          </p>

          {/* Large Image */}
          <div className="mb-12">
            <img 
              src={absec} 
              alt="Perfume Collection Display"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          {/* What Makes Us Unique */}
          <div id="unique" className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-b from-amber-950/20 to-black border border-amber-900/30 rounded-lg p-6">
              <h4 className="text-xl font-bold mb-4 text-amber-500">Locally Inspired</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Our fragrances reflect the rich cultural heritage, textures, and landscapes of various regions around the world, creating memories in the sensory cherry blossom groves of Japan, verdant vineyards of Tuscany and the mystical forests of Scandinavia.
              </p>
            </div>

            <div className="bg-gradient-to-b from-amber-950/20 to-black border border-amber-900/30 rounded-lg p-6">
              <h4 className="text-xl font-bold mb-4 text-amber-500">High-Quality Ingredients</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                We source only the finest, sustainable ingredients that not only elevate the quality of our scents but also honor the environment. Each note and essence is carefully sourced materials from vetted farmers, ensuring natural purity and an enchanting and luxurious olfactory experience.
              </p>
            </div>

            <div className="bg-gradient-to-b from-amber-950/20 to-black border border-amber-900/30 rounded-lg p-6">
              <h4 className="text-xl font-bold mb-4 text-amber-500">Personalized Service</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                We recognize that each person has their own scent story, which is deeply personal and significant. Our team is committed to offering a fragrance that complements your unique personality. We provide consultations to help you navigate our collection, helping to guide you every step of the journey.
              </p>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-gray-300 leading-relaxed">
              Join us on this olfactory adventure as we celebrate the diverse tapestry of scents from around the world. Discover the captivating aromas that embody the essence of local cultures and connect with the beauty of our shared humanity.
            </p>
            <p className="text-gray-400 italic">
              Thank you for being a part of our journey.
            </p>
            <p className="text-amber-500 font-semibold">
              With love and gratitude,
            </p>
            <p className="text-amber-500 font-bold text-lg">
              The Local Face Perfumery Team
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-b from-amber-950/10 to-black">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-amber-950/30 to-black border border-amber-900/30 rounded-lg p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Newsletter Signup */}
              <div>
                <h3 className="text-3xl font-bold mb-4 text-amber-500">Local Face</h3>
                <p className="text-lg mb-6">Subscribe to Our Newsletter:</p>
                <p className="text-gray-400 text-sm mb-6">
                  Get the latest updates on new arrivals and special promotions!
                </p>
                <div className="flex gap-2 mb-4">
                  <input 
                    type="email"
                    placeholder="Email address"
                    className="flex-1 px-4 py-3 rounded bg-black/50 border border-amber-900/30 focus:border-amber-500 focus:outline-none text-white text-sm"
                  />
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded transition">
                    Sign Up
                  </button>
                </div>
              </div>

              {/* Footer Links */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold mb-4 text-amber-500">Categories</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">Unisex</a></li>
                    <li><a href="#" className="hover:text-amber-500">Women</a></li>
                    <li><a href="#" className="hover:text-amber-500">Men</a></li>
                  </ul>
                  
                  <h4 className="font-bold mb-4 mt-6 text-amber-500">Shopping</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">Payment</a></li>
                    <li><a href="#" className="hover:text-amber-500">Delivery</a></li>
                    <li><a href="#" className="hover:text-amber-500">Return Process</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-4 text-amber-500">Customer care</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">About us</a></li>
                    <li><a href="#" className="hover:text-amber-500">Terms & Conditions</a></li>
                    <li><a href="#" className="hover:text-amber-500">Privacy policy</a></li>
                    <li><a href="#" className="hover:text-amber-500">Disclaimer</a></li>
                  </ul>
                  
                  <h4 className="font-bold mb-4 mt-6 text-amber-500">Pages</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">Shop</a></li>
                    <li><a href="#" className="hover:text-amber-500">Contact us</a></li>
                    <li><a href="#" className="hover:text-amber-500">Our Story</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-amber-900/20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-sm">
          <p>&copy; 2026 Local Face Perfumery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}