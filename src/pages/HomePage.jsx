import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [featuredPlants, setFeaturedPlants] = useState([
    {
      id: 1,
      name: 'Monstera Deliciosa',
      category: 'Indoor',
      price: 1499,
      image: 'https://image.izettle.com/product/800x800/JKo9XCc6EemMfAZPhI1_dQ-qDNVMHT8EeqHJnZPdZXx5g.jpeg',
      description: 'The Swiss Cheese Plant, known for its unique leaf holes and easy care.',
    },
    {
      id: 2,
      name: 'Lavender',
      category: 'Outdoor',
      price: 350,
      image: 'https://api.a0.dev/assets/image?text=Lavender%20Plant%20with%20purple%20flowers&aspect=1:1',
      description: 'Fragrant herb with beautiful purple blooms, perfect for gardens.',
    },
    {
      id: 3,
      name: 'Snake Plant',
      category: 'Indoor',
      price: 795,
      image: 'https://api.a0.dev/assets/image?text=Snake%20Plant%20with%20tall%20green%20leaves&aspect=1:1',
      description: 'Air-purifying, low-maintenance plant that thrives in any light condition.',
    },
    {
      id: 4,
      name: 'Lucky Bamboo',
      category: 'Indoor',
      price: 999,
      image: 'https://www.chhajedgarden.com/cdn/shop/products/SDL672333580_1386595028_image3-a4745_1200x1405.jpg?v=1619513058',
      description: 'Brings good luck, purifies air, and thrives in water with minimal care – perfect for home or office.',
    },
    {
      id: 5,
      name: 'Money Plant',
      category: 'Indoor',
      price: 99,
      image: 'https://i1.fnp.sg/images/pr/x/v20201015001442/beautiful-classic-money-plant_2.jpg',
      description: 'Green charm for your space – purifies air, spreads good vibes, and needs minimal care.',
    },
    {
      id: 6,
      name: 'Dracaena Reflexa',
      category: 'Outdoor',
      price: 899,
      image: 'https://apollointeriors.com/wp-content/uploads/2019/05/spider-plant.jpg',
      description: 'the Song of India adds a vibrant touch of tropical elegance to any space with zero fuss.',
    },
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-green-800 text-white">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div 
          className="relative h-96 md:h-[500px] flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.finegardening.com/app/uploads/2024/08/07170117/GPOD-Hu-pink-and-purple.jpg')` }}
        >
          <div className="text-center px-4 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome to Green Haven</h1>
            <p className="text-lg md:text-xl mb-8">Your eco-friendly plant nursery with sustainable gardening solutions</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/catalog" 
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
              >
                Explore Plants
              </Link>
              <Link 
                to="/contact" 
                className="bg-transparent hover:bg-white hover:text-green-800 text-white border-2 border-white px-6 py-3 rounded-md font-medium transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-12 md:py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-6">Our Eco Philosophy</h2>
            <p className="text-gray-700 mb-8">
              At Green Haven, we believe in sustainable gardening practices that nurture both plants and our planet. 
              Our nursery specializes in locally-grown, organic plants that thrive in your environment while minimizing 
              ecological impact. From seed to soil, we prioritize eco-friendly methods at every step.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Sustainable Growing</h3>
                <p className="text-gray-600 text-sm">We use organic methods and sustainable practices to grow healthy plants.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Eco-Friendly Packaging</h3>
                <p className="text-gray-600 text-sm">All our products come in biodegradable or recyclable packaging.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">Local Delivery</h3>
                <p className="text-gray-600 text-sm">We offer carbon-neutral local delivery to reduce environmental impact.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-green-800 mb-12">Featured Plants</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src={plant.image} 
                  alt={plant.name} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-gray-800">{plant.name}</h3>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">{plant.category}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{plant.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-green-700">{plant.price.toFixed(2)}/-</span>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/catalog" 
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
            >
              View All Plants
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Banner */}
      <section className="py-12 md:py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Summer Gardening Collection</h2>
              <p className="mb-6">
                Discover our curated selection of heat-resistant plants perfect for your summer garden.
                Enjoy 15% off on all outdoor plants this month!
              </p>
              <Link 
                to="/shop" 
                className="inline-block bg-white text-green-700 hover:bg-green-100 px-6 py-3 rounded-md font-medium transition-colors"
              >
                Shop the Collection
              </Link>
            </div>
            <div className="md:w-2/5">
              <img 
                src="https://api.a0.dev/assets/image?text=Summer%20garden%20with%20colorful%20flowers%20and%20plants&aspect=4:3" 
                alt="Summer Garden Collection" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-green-800 mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-700 font-bold">MK</span>
                </div>
                <div>
                  <h4 className="font-semibold">Megha Khadke</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"The plants I received were healthy and vibrant. The eco-friendly packaging was a nice touch, and I appreciate their commitment to sustainability."</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-700 font-bold">AB</span>
                </div>
                <div>
                  <h4 className="font-semibold">Atish Bhurevar</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"The gardening tips from their blog helped me create a thriving vegetable garden. Their customer service is exceptional and very knowledgeable."</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-700 font-bold">RP</span>
                </div>
                <div>
                  <h4 className="font-semibold">Ram Patil</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(4)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">"I love the selection of rare houseplants. My Monstera is thriving! The only reason for 4 stars is that delivery took a bit longer than expected."</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}