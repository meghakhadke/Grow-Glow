import { useState } from 'react';

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [plants, setPlants] = useState([
    {
      id: 1,
      name: 'Monstera Deliciosa',
      category: 'Indoor',
      price: 2590,
      image: 'public\\Monstera_Deliciosa.webp',
      description: 'The Swiss Cheese Plant, known for its unique leaf holes and easy care.',
    },
    {
      id: 2,
      name: 'Lavender',
      category: 'Outdoor',
      price: 350,
      image: 'public\\Lavender.webp',
      description: 'Fragrant herb with beautiful purple blooms, perfect for gardens.',
    },
    {
      id: 3,
      name: 'Snake Plant',
      category: 'Indoor',
      price: 795,
      image: 'public\\Snake Plant.webp',
      description: 'Air-purifying, low-maintenance plant that thrives in any light condition.',
    },
    {
      id: 4,
      name: 'Fiddle Leaf Fig',
      category: 'Indoor',
      price: 3317,
      image: 'public\\Fiddle Leaf Fig.webp',
      description: 'Popular houseplant with large, violin-shaped leaves that add drama to any space.',
    },
    {
      id: 5,
      name: 'Rosemary',
      category: 'Herb',
      price: 776,
      image: 'public\\Rosemary.webp',
      description: 'Aromatic herb with needle-like leaves, perfect for cooking and gardens.',
    },
    {
      id: 6,
      name: 'Aloe Vera',
      category: 'Succulent',
      price: 302,
      image: 'public\\Aloe Vera.webp',
      description: 'Medicinal plant with thick, spiky leaves containing soothing gel.',
    },
    {
      id: 7,
      name: 'Boston Fern',
      category: 'Indoor',
      price: 1985,
      image: 'public\\Boston Fern.webp',
      description: 'Classic fern with feathery fronds that adds a touch of elegance.',
    },
    {
      id: 8,
      name: 'Basil',
      category: 'Herb',
      price: 603,
      image: 'public\\Basil.webp',
      description: 'Essential culinary herb with aromatic leaves, easy to grow indoors or out.',
    },
    {
      id: 9,
      name: 'Echeveria',
      category: 'Succulent',
      price: 641,
      image: 'public\\Echeveria.webp',
      description: 'Drought-resistant succulent with beautiful rosette formation.',
    },
  ]);

  const categories = ['all', 'Indoor', 'Outdoor', 'Herb', 'Succulent'];

  const filteredPlants = selectedCategory === 'all' 
    ? plants 
    : plants.filter(plant => plant.category === selectedCategory);

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Plant Catalog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our diverse collection of eco-friendly plants. From air-purifying indoor varieties 
            to hardy outdoor species, we have the perfect green companion for your space.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Plants' : category}
            </button>
          ))}
        </div>

        {/* Plants Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlants.map((plant) => (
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
                  <span className="text-lg font-bold text-green-700">{plant.price.toFixed()}/-</span>
                  <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPlants.length === 0 && (
          <div className="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No plants found</h3>
            <p className="text-gray-500">We couldn't find any plants in this category. Please try another category.</p>
          </div>
        )}
      </div>
    </div>
  );
}