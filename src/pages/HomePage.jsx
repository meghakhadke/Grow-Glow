import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function HomePage() {
const [featuredPlants, setFeaturedPlants] = useState([
  {
    id: 1,
    name: 'Monstera Deliciosa',
    category: 'Indoor',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'The Swiss Cheese Plant, known for its unique leaf holes and easy care.',
  },
  {
    id: 2,
    name: 'Lavender',
    category: 'Outdoor',
    price: 350,
    image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'Fragrant herb with beautiful purple blooms, perfect for gardens.',
  },
  {
    id: 3,
    name: 'Snake Plant',
    category: 'Indoor',
    price: 795,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'Air-purifying, low-maintenance plant that thrives in any light condition.',
  },
  {
    id: 4,
    name: 'Lucky Bamboo',
    category: 'Indoor',
    price: 999,
    image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'Brings good luck, purifies air, and thrives in water with minimal care – perfect for home or office.',
  },
  {
    id: 5,
    name: 'Money Plant',
    category: 'Indoor',
    price: 99,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'Green charm for your space – purifies air, spreads good vibes, and needs minimal care.',
  },
  {
    id: 6,
    name: 'Dracaena Reflexa',
    category: 'Outdoor',
    price: 899,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
    description: 'The Song of India adds a vibrant touch of tropical elegance to any space with zero fuss.',
  },
]);


  return (
    <div>
      {/* Hero Section */}
      <section className="relative gradient-bg text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-transparent to-emerald-500/20"></div>
        <div 
          className="relative h-screen flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=1080&fit=crop&crop=center&auto=format&q=80')" }}
        >
          <div className="text-center px-4 max-w-5xl mx-auto slide-in-up">
            <h1 className="text-4xl md:text-7xl font-bold mb-6 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-white via-green-100 to-emerald-200">
              Welcome to Grow & Glow
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-green-50 max-w-3xl mx-auto leading-relaxed">
              Your premium eco-friendly plant nursery with sustainable gardening solutions for modern living
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                to="/catalog" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl glow-effect text-lg"
              >
                🌱 Explore Plants
              </Link>
              <Link 
                to="/contact" 
                className="glass-effect hover:bg-white hover:text-green-800 text-white border-2 border-white/30 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg"
              >
                💬 Contact Us
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <div className="w-20 h-20 bg-green-400 rounded-full float-animation"></div>
        </div>
        <div className="absolute bottom-32 right-16 opacity-20">
          <div className="w-16 h-16 bg-emerald-300 rounded-full float-animation" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="absolute top-1/2 right-20 opacity-20">
          <div className="w-12 h-12 bg-green-500 rounded-full float-animation" style={{animationDelay: '2s'}}></div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-8">Our Eco Philosophy</h2>
            <p className="text-gray-700 mb-12 text-lg md:text-xl leading-relaxed">
              At Grow & Glow, we believe in sustainable gardening practices that nurture both plants and our planet. 
              Our nursery specializes in locally-grown, organic plants that thrive in your environment while minimizing 
              ecological impact. From seed to soil, we prioritize eco-friendly methods at every step. 🌍
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-4">🌱 Sustainable Growing</h3>
                <p className="text-gray-600 leading-relaxed">We use organic methods and sustainable practices to grow healthy plants that benefit both you and the environment.</p>
              </div>
              <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-4">📦 Eco-Friendly Packaging</h3>
                <p className="text-gray-600 leading-relaxed">All our products come in biodegradable or recyclable packaging, reducing waste and protecting our planet.</p>
              </div>
              <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-4">🚚 Local Delivery</h3>
                <p className="text-gray-600 leading-relaxed">We offer carbon-neutral local delivery to reduce environmental impact and support our community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-16 md:py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-gradient mb-16">✨ Featured Plants</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {featuredPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-2xl overflow-hidden shadow-xl card-3d hover:shadow-2xl transition-all duration-500 group">
                <div className="relative overflow-hidden">
                <img 
                  src={plant.image} 
                  alt={plant.name} 
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-emerald-500 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                      {plant.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                      {plant.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-6 leading-relaxed">{plant.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-gradient">₹{plant.price.toFixed()}/-</span>
                    <button className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                      🛒 Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link 
              to="/catalog" 
              className="inline-block bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl glow-effect"
            >
              🌿 View All Plants
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Banner */}
      <section className="py-16 md:py-20 gradient-bg text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-emerald-600/30"></div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between relative z-10">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                🌞 Summer Gardening Collection
              </h2>
              <p className="mb-8 text-xl text-green-50 leading-relaxed">
                Discover our curated selection of heat-resistant plants perfect for your summer garden.
                Enjoy <span className="text-yellow-300 font-bold text-2xl">15% OFF</span> on all outdoor plants this month!
              </p>
              <Link 
                to="/shop" 
                className="inline-block bg-white text-green-700 hover:bg-green-50 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                🛍️ Shop the Collection
              </Link>
            </div>
            <div className="lg:w-2/5">
              <img 
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center&auto=format&q=80" 
                alt="Summer Garden Collection" 
                className="rounded-2xl shadow-2xl card-3d hover:shadow-3xl transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50 relative">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-gradient mb-16">💬 What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-white font-bold text-lg">MK</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800">Megha Khadke</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic text-lg leading-relaxed">"The plants I received were healthy and vibrant. The eco-friendly packaging was a nice touch, and I appreciate their commitment to sustainability. 🌱"</p>
            </div>
            <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-white font-bold text-lg">AB</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800">Atish Bhurevar</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic text-lg leading-relaxed">"The gardening tips from their blog helped me create a thriving vegetable garden. Their customer service is exceptional and very knowledgeable. 🥕"</p>
            </div>
            <div className="glass-effect p-8 rounded-2xl shadow-xl card-3d hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-green-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-white font-bold text-lg">RP</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-800">Ram Patil</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(4)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic text-lg leading-relaxed">"I love the selection of rare houseplants. My Monstera is thriving! The only reason for 4 stars is that delivery took a bit longer than expected. 🌿"</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}