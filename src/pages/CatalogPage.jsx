import { useState } from 'react';

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [plants, setPlants] = useState([
    {
      id: 1,
      name: 'Monstera Deliciosa',
      category: 'Indoor',
      price: 2590,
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
      name: 'Fiddle Leaf Fig',
      category: 'Indoor',
      price: 3317,
      image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Popular houseplant with large, violin-shaped leaves that add drama to any space.',
    },
    {
      id: 5,
      name: 'Rosemary',
      category: 'Herb',
      price: 776,
      image: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Aromatic herb with needle-like leaves, perfect for cooking and gardens.',
    },
    {
      id: 6,
      name: 'Aloe Vera',
      category: 'Succulent',
      price: 302,
      image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Medicinal plant with thick, spiky leaves containing soothing gel.',
    },
    {
      id: 7,
      name: 'Boston Fern',
      category: 'Indoor',
      price: 1985,
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Classic fern with feathery fronds that adds a touch of elegance.',
    },
    {
      id: 8,
      name: 'Basil',
      category: 'Herb',
      price: 603,
      image: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Essential culinary herb with aromatic leaves, easy to grow indoors or out.',
    },
    {
      id: 9,
      name: 'Echeveria',
      category: 'Succulent',
      price: 641,
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=800&h=600&fit=crop&crop=center&auto=format&q=80',
      description: 'Drought-resistant succulent with beautiful rosette formation.',
    },
  ]);

  const categories = ['all', 'Indoor', 'Outdoor', 'Herb', 'Succulent'];

  const filteredPlants = selectedCategory === 'all' 
    ? plants 
    : plants.filter(plant => plant.category === selectedCategory);

  return (
    <div className="py-16 md:py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6">🌿 Plant Catalog</h1>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Explore our diverse collection of eco-friendly plants. From air-purifying indoor varieties 
            to hardy outdoor species, we have the perfect green companion for your space. 🏡
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-xl glow-effect'
                  : 'bg-white text-gray-700 hover:bg-green-50 hover:text-green-700 hover:shadow-xl'
              }`}
            >
              {category === 'all' ? 'All Plants' : category}
            </button>
          ))}
        </div>

        {/* Plants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
          {filteredPlants.map((plant) => (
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

        {/* Empty State */}
        {filteredPlants.length === 0 && (
          <div className="text-center py-20 glass-effect rounded-2xl shadow-xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-gray-400 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">🔍 No plants found</h3>
            <p className="text-gray-500 text-lg">We couldn't find any plants in this category. Please try another category.</p>
          </div>
        )}
      </div>
    </div>
  );
}