import React from 'react';
import ser1 from '../assets/ser1.png';
import ser2 from '../assets/ser2.png';
import ser3 from '../assets/ser3.png';
import ser4 from '../assets/ser4.png';
import ser5 from '../assets/ser5.png';
import ser6 from '../assets/ser6.png';
import { Link } from 'react-router-dom';
export default function LuxuryPerfumeWebsite() {
  const services = [
    {
      number: '01.',
      title: 'Personal Fragrance Consultations',
      description: 'Choosing the right fragrance can be a deeply personal experience. Our team of knowledgeable consultants is here to guide you through our collection of distinctive and timeless products. Whether you are looking for a signature scent, a gift for a loved one, or even something to mark a special occasion, our dedicated staff will take the time to understand your preferences and suggest the perfect match.',
      image: ser1,
      imagePosition: 'right'
    },
    {
      number: '02.',
      title: 'Custom Fragrance Creation',
      description: 'Experience the art of bespoke perfumery with our custom fragrance creation service. Are you ready to embark on a scent journey that is exclusively yours. From selecting individual notes to blending them into a harmonious symphony, we will work closely with you to design a scent that reflects your personality and style. Imagine walking into a room with a scent that is uniquely yours, a fragrance as personal as your signature.',
      image: ser2,
      imagePosition: 'left'
    },
    {
      number: '03.',
      title: 'Scented Gift Selection',
      description: 'Looking for a meaningful gift that leaves a lasting impression? Our scented gift selection service is designed to help you find the perfect fragrance gift for any occasion. Whether it is a birthday, anniversary, or holiday celebration, our staff will assist in selecting a fragrance that beautifully aligns with your recipient personality and interests. Let us help you.',
      image: ser3,
      imagePosition: 'right'
    },
    {
      number: '04.',
      title: 'Fragrance Events and Workshops',
      description: 'Join us for fragrance events, panels and workshops designed to spark your curiosity. Interactive sessions are led by industry professionals and experts, and discover the nuances of different fragrances and notes. These events are perfect for both fragrance enthusiasts and novices looking to deepen their understanding or expand your olfactory knowledge.',
      image: ser4,
      imagePosition: 'left'
    },
    {
      number: '05.',
      title: 'Eco-friendly Initiatives',
      description: 'At Local Face, we are committed to sustainability and ethical sourcing in everything we do. As part of our services, we offer guidance on selecting environmentally-friendly and socially conscious ingredients and products. Let us help you make informed choices that positively impact the environment and are dedicated to making a positive impact on the planet.',
      image: ser5,
      imagePosition: 'right'
    },
    {
      number: '06.',
      title: 'Online Shopping Convenience',
      description: 'Explore our carefully curated collection of perfumes from the comfort of your home. Our user-friendly website offers a seamless online shopping experience, complete with detailed descriptions and customer reviews. Plus, our efficient delivery service ensures that you can enjoy your new fragrance without delay. Get hassle-free shopping today with fast and secure customer support. Now it is easy to reach out to our customer support team for any assistance during your shopping journey.',
      image: ser6,
      imagePosition: 'left'
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
     

      {/* Breadcrumb */}
      <div className="pt-20 px-4 max-w-7xl mx-auto">
        <p className="text-sm text-gray-400 py-4">
          <Link to="/home">Home</Link> / <span className="text-amber-500">Services</span>
        </p>
      </div>

      {/* Hero Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200" 
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-8">Our Services</h2>
          <p className="text-gray-300 leading-relaxed">
            At Local Face, we are dedicated to providing you with a delightful and immersive perfume experience. Our services are designed to ensure that you find the scent that best fits your unique personality and tastes. From personalized consultations to custom fragrance creations, we celebrate your unique personality and style. We take pride in offering a range of services that enhance your journey with us.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        {services.map((service, index) => (
          <div 
            key={index} 
            className={`grid md:grid-cols-2 gap-8 mb-20 items-center ${
              service.imagePosition === 'left' ? 'md:grid-flow-dense' : ''
            }`}
          >
            <div className={service.imagePosition === 'left' ? 'md:col-start-2' : ''}>
              <h3 className="text-5xl font-bold text-amber-500 mb-4">{service.number}</h3>
              <h4 className="text-2xl font-bold mb-6">{service.title}</h4>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </div>

            <div className={service.imagePosition === 'left' ? 'md:col-start-1 md:row-start-1' : ''}>
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-80 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Text */}
      <section className="py-12 max-w-4xl mx-auto px-4 text-center">
        <p className="text-gray-300 leading-relaxed mb-6">
          At Local Face, our passion for perfumery shines as we go above and beyond to serve you better. We invite you to experience our exceptional services and indulge in the world of luxurious scents. Let us be your trusted fragrance destination, where your olfactory dreams become reality.
        </p>
        <p className="text-gray-300 leading-relaxed mb-4">
          Whether you are seeking the perfect scent, interested in custom creations, or want to learn more about the art of perfumery, our knowledgeable team is here to assist you. Let us embark on this sensory journey together, because at Local Face, we believe that your fragrance tells your story and we are here to make your fragrance experience a truly unforgettable one.
        </p>
        <p className="text-amber-500 font-semibold text-lg">
          Your Local Face Team
        </p>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-b from-black to-amber-950/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-gradient-to-r from-amber-950/30 to-black border border-amber-900/30 rounded-lg p-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-3xl font-bold mb-4 text-amber-500">Local Face</h3>
                <p className="text-lg mb-6">Subscribe to Our Newsletter:</p>
                <p className="text-gray-400 text-sm mb-6">
                  Get the latest updates on new arrivals and special promotions!
                </p>
                <div className="flex gap-2 mb-6">
                  <input 
                    type="email"
                    placeholder="Email address"
                    className="flex-1 px-4 py-3 rounded bg-black/50 border border-amber-900/30 focus:border-amber-500 focus:outline-none text-white text-sm"
                  />
                  <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded transition">
                    Sign Up
                  </button>
                </div>
                
                <div className="flex gap-3">
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center text-white text-xs hover:bg-blue-500 transition">f</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs hover:bg-blue-700 transition">in</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs hover:bg-blue-600 transition">t</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs hover:bg-purple-700 transition">i</a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold mb-4 text-amber-500 text-sm">Categories</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">Unisex</a></li>
                    <li><a href="#" className="hover:text-amber-500">Women</a></li>
                    <li><a href="#" className="hover:text-amber-500">Men</a></li>
                  </ul>
                  
                  <h4 className="font-bold mb-4 mt-6 text-amber-500 text-sm">Shopping</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">Payment</a></li>
                    <li><a href="#" className="hover:text-amber-500">Delivery</a></li>
                    <li><a href="#" className="hover:text-amber-500">Return process</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold mb-4 text-amber-500 text-sm">Customer care</h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-amber-500">About us</a></li>
                    <li><a href="#" className="hover:text-amber-500">Terms & Conditions</a></li>
                    <li><a href="#" className="hover:text-amber-500">Privacy policy</a></li>
                    <li><a href="#" className="hover:text-amber-500">Disclaimer</a></li>
                  </ul>
                  
                  <h4 className="font-bold mb-4 mt-6 text-amber-500 text-sm">Pages</h4>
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
      <footer className="bg-black border-t border-amber-900/20 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400 text-xs">
          <p>© 2026 Local Face All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}