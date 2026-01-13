import React from 'react';
import msec1 from '../assets/msec1.png';
import msec2 from '../assets/msec2.png';
import msec3 from '../assets/msec3.png';
import msec4 from '../assets/msec4.png';
import headcontent from '../assets/headcontent.png';
import headcontent2 from '../assets/headcontent2.png';
import backhead from '../assets/backhead.png';
import col1 from '../assets/col1.png';
import col2 from '../assets/col2.png';
import col3 from '../assets/col3.png';
import col4 from '../assets/col4.png';
import col5 from '../assets/col5.png';
import col6 from '../assets/col6.png';
import col7 from '../assets/col7.png';
import backsale from '../assets/backsale.png';
export default function LuxuryPerfumeWebsite() {
  const products = [
    { id: 1, name: 'Luxurious Elixir Royale', price: 850, img: msec1 },
    { id: 2, name: 'The Golden Legacy', price: 920, img: msec2 },
    { id: 3, name: 'Luxurious Elixir', price: 780, img: msec3 },
    { id: 4, name: 'Luxurious Essence', price: 1200, img: msec4 }
  ];

  const collections = [
    { name: 'Designer Modern Collection', img: col1 },
    { name: 'Tribal Essentials Collection', img: col2 },
    { name: 'Heritage Collection', img: col3 },
    { name: 'Essential Seasonals Collection', img: col4 },
    { name: 'Whispering Woods Collection', img: col5 },
    { name: 'Liquid Illusion Treasures', img: col6 },
    { name: 'Timeless Serenity Collection', img: col7 }
  ];

  const articles = [
    {
      title: 'The Sparkling Symphony of Lavender',
      desc: 'Discover the enchanting world of lavender scents and their calming properties',
      img: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600'
    },
    {
      title: 'The Art of Carrying a Luxury Perfume',
      desc: 'Learn the sophisticated techniques of wearing and layering fragrances',
      img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600'
    },
    {
      title: 'The Timeless Elegance of Rose',
      desc: 'Explore the romantic journey of rose essence in perfumery',
      img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600'
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Navigation */}
     

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/10 to-black"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Elevate Your Spirit with <span className="text-amber-500">Victory Scented Fragrances!</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Step into a world where the sweet smell of victory intertwines with sophistication
            </p>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition transform hover:scale-105">
              Shop Now
            </button>
          </div>
          <div className="flex justify-center">
            <img 
              src={headcontent} 
              alt="Luxury Perfume"
              className="w-[430px] h-[769px] object-cover rounded-lg  "
            />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section
  className="relative py-20 bg-gradient-to-b from-black to-amber-950/10 bg-cover bg-center"
  style={{
    backgroundImage: `url(${backhead})`
  }}
>
  <div className="relative max-w-4xl h-88 mx-auto px-4 text-center">
    <h3 className="text-4xl font-bold mb-6 text-amber-500">
      Welcome to Local Face
    </h3>
    <p className="text-gray-300 leading-relaxed">
      Welcome to Local Face Perfumery, where the spirit of victory sets the stage
      for an exceptional olfactory journey. Founded on a legacy of triumph, our
      boutique fragrance house seamlessly blends tradition with innovation. Each
      meticulously crafted scent embodies the essence of success, empowering
      individuals to embrace their unique journeys. At Local Face, we believe
      that every scent is a celebration, a moment captured in fragrance.
    </p>
  </div>
</section>

      
      
      
     

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img 
              src={headcontent2} 
              alt="Perfume Bottle with Nature"
              className=" w-167.5 h-143.25 rounded-lg shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-4xl font-bold mb-6 text-amber-500">Our Values</h3>
            <p className="text-gray-300 mb-4">
              At Local Face, we celebrate the great in both our fragrances and practices. Like a triumphant victory, our scents are a testament to dedication and craftsmanship.
            </p>
            <p className="text-gray-300">
              Embracing sustainability and conscious living, Local Face takes pride in our responsible practices, creating a collection where environmental responsibility meets luxurious indulgence.
            </p>
          </div>
        </div>
      </section>

    
      
    
     
        
       

      {/* Best Selling Products */}
      <section id="products" className="py-20 bg-gradient-to-b from-black to-amber-950/10">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-amber-500">Best Selling Products</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-gradient-to-b from-amber-950/20 to-black border border-amber-900/30 rounded-lg p-6 hover:border-amber-500/50 transition transform hover:scale-105">
                <img 
                  src={product.img} 
                  alt={product.name}
                  className="w-62.5 h-68 object-cover rounded-lg mb-4"
                />
                <h4 className="text-lg font-semibold mb-2 text-center">{product.name}</h4>
                <p className="text-amber-500 text-xl font-bold text-center mb-4">${product.price}</p>
               
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-amber-500">Our Collections</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.map((collection, idx) => (
              <div key={idx} className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square">
                <img 
                  src={collection.img} 
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-amber-950/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-white font-semibold text-center">{collection.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section 
      className="relative py-20 bg-gradient-to-b from-black to-amber-950/10 bg-cover bg-center"
  style={{
    backgroundImage: `url(${backsale})`
  }}>
        <div className="max-w-7xl max-w-4xl h-112 mx-7.5 px-4  content-center">
         
          <h3 className="text-5xl font-bold mb-4">Perfume Year-End Sale!</h3>
          <p className="text-3xl text-amber-500 font-bold mb-6">Up to 50% OFF</p>
          <p className="text-gray-300 mb-8 max-w-2xl ">
            Discover an aromatic collection of enchanting scents at unbeatable prices during our exclusive sale!
          </p>
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition transform hover:scale-105">
            Explore Deals
          </button>
            
        </div>
      </section>

      {/* Articles */}
      <section id="articles" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-amber-500">Latest Articles</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <div key={idx} className="bg-gradient-to-b from-amber-950/20 to-black border border-amber-900/30 rounded-lg overflow-hidden hover:border-amber-500/50 transition">
                <img 
                  src={article.img} 
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3">{article.title}</h4>
                  <p className="text-gray-400 mb-4">{article.desc}</p>
                  <button className="text-amber-500 hover:text-amber-400 transition">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-b from-black to-amber-950/10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-amber-950/30 to-black border border-amber-900/30 rounded-lg p-8 text-center">
            <h3 className="text-3xl font-bold mb-4 text-amber-500">Subscribe to Our Newsletter</h3>
            <p className="text-gray-300 mb-6">
              Receive updates on New Arrivals and Special Promotions!
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-black/50 border border-amber-900/30 focus:border-amber-500 focus:outline-none text-white"
              />
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-lg transition transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-amber-900/20 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4 text-amber-500">Local Face</h4>
              <p className="text-gray-400 text-sm">
                Exquisite fragrances that celebrate victory and sophistication.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-amber-500">Categories</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-amber-500">Unisex</a></li>
                <li><a href="#" className="hover:text-amber-500">Women</a></li>
                <li><a href="#" className="hover:text-amber-500">Men</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-amber-500">Shopping</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-amber-500">Payment</a></li>
                <li><a href="#" className="hover:text-amber-500">Delivery</a></li>
                <li><a href="#" className="hover:text-amber-500">Return Process</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-amber-500">Customer Care</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-amber-500">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-amber-500">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-amber-500">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-amber-900/20 text-center text-gray-400 text-sm">
            <p>&copy; 2026 Local Face. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}