import { useState } from 'react';

export default function ShopPage() {
  const [products, setProducts] = useState([
    // Soil & Fertilizers
    {
      id: 1,
      name: 'Organic Potting Soil',
      category: 'Soil & Fertilizers',
      price: 799,
      image: 'https://api.a0.dev/assets/image?text=Organic%20potting%20soil%20in%20eco-friendly%20packaging&aspect=1:1',
      description: 'Premium organic potting mix perfect for indoor and outdoor plants.',
      bestseller: true,
    },
    {
      id: 31,
      name: 'Coco Peat Brick - Compressed Soil',
      category: 'Soil & Fertilizers',
      price: 225,
      image: 'https://api.a0.dev/assets/image?text=Compressed%20coco%20peat%20brick&aspect=1:1',
      description: 'Water-expandable coco peat ideal for moisture retention and root growth.',
      bestseller: false,
    },
    {
      id: 32,
      name: 'Worm Castings Organic Fertilizer',
      category: 'Soil & Fertilizers',
      price: 499,
      image: 'https://api.a0.dev/assets/image?text=Worm%20castings%20organic%20fertilizer%20pack&aspect=1:1',
      description: 'Natural soil booster rich in nutrients for healthier plants.',
      bestseller: true,
    },
    {
      id: 33,
      name: 'Bone Meal Fertilizer',
      category: 'Soil & Fertilizers',
      price: 399,
      image: 'https://api.a0.dev/assets/image?text=Bone%20meal%20fertilizer%20packet&aspect=1:1',
      description: 'Phosphorus-rich fertilizer that promotes strong root growth.',
      bestseller: false,
    },
    {
      id: 34,
      name: 'Compost Enricher Powder',
      category: 'Soil & Fertilizers',
      price: 279,
      image: 'https://api.a0.dev/assets/image?text=Compost%20booster%20powder%20for%20soil&aspect=1:1',
      description: 'Accelerates composting and improves nutrient content in soil.',
      bestseller: false,
    },
    {
      id: 35,
      name: 'All-Purpose Plant Fertilizer Pellets',
      category: 'Soil & Fertilizers',
      price: 349,
      image: 'https://api.a0.dev/assets/image?text=All-purpose%20fertilizer%20pellets%20for%20plants&aspect=1:1',
      description: 'Slow-release pellets suitable for all plant types.',
      bestseller: true,
    },

    // Pots & Planters
    {
      id: 3,
      name: 'Ceramic Plant Pot - Sage',
      category: 'Pots & Planters',
      price: 274,
      image: 'https://api.a0.dev/assets/image?text=Sage%20green%20ceramic%20plant%20pot&aspect=1:1',
      description: 'Handcrafted ceramic pot with drainage hole and saucer.',
      bestseller: true,
    },
    {
      id: 16,
      name: 'Terracotta Pot Set - Small & Medium',
      category: 'Pots & Planters',
      price: 499,
      image: 'https://api.a0.dev/assets/image?text=Terracotta%20plant%20pots%20set%20with%20natural%20finish&aspect=1:1',
      description: 'Classic terracotta pots with earthy charm and drainage holes.',
      bestseller: true,
    },
    {
      id: 18,
      name: 'Wall Mounted Planter – Metal Frame',
      category: 'Pots & Planters',
      price: 749,
      image: 'https://api.a0.dev/assets/image?text=Wall%20mounted%20metal%20plant%20holder&aspect=1:1',
      description: 'Stylish wall-mounted planter with gold-finish metal frame.',
      bestseller: true,
    },
    {
      id: 20,
      name: 'Colorful Ceramic Pot Trio',
      category: 'Pots & Planters',
      price: 849,
      image: 'https://api.a0.dev/assets/image?text=Colorful%20ceramic%20plant%20pot%20set&aspect=1:1',
      description: 'Set of three vibrant ceramic pots for succulents and herbs.',
      bestseller: true,
    },
    {
      id: 8,
      name: 'Hanging Macramé Plant Holder',
      category: 'Pots & Planters',
      price: 899,
      image: 'https://api.a0.dev/assets/image?text=Macrame%20plant%20hanger%20with%20wooden%20beads&aspect=1:1',
      description: 'Handcrafted cotton macramé hanger for indoor plants.',
      bestseller: false,
    },
    {
      id: 17,
      name: 'White Marble Finish Planter',
      category: 'Pots & Planters',
      price: 639,
      image: 'https://api.a0.dev/assets/image?text=Marble%20finish%20ceramic%20plant%20pot&aspect=1:1',
      description: 'Elegant marble-look ceramic pot perfect for modern interiors.',
      bestseller: false,
    },
    {
      id: 19,
      name: 'Bamboo Planter with Stand',
      category: 'Pots & Planters',
      price: 1049,
      image: 'https://api.a0.dev/assets/image?text=Bamboo%20planter%20with%20wooden%20stand&aspect=1:1',
      description: 'Eco-friendly bamboo planter elevated with a wooden stand.',
      bestseller: false,
    },

    // Tools & Accessories
    {
      id: 2,
      name: 'Folding Garden Kneeler',
      category: 'Tools & Accessories',
      price: 1350,
      image: 'https://api.a0.dev/assets/image?text=Foldable%20garden%20kneeler%20with%20handles&aspect=1:1',
      description: 'Comfortable kneeling pad with side handles for support.',
      bestseller: false,
    },
    {
      id: 5,
      name: 'Copper Watering Can',
      category: 'Tools & Accessories',
      price: 3019,
      image: 'https://api.a0.dev/assets/image?text=Copper%20watering%20can%20with%20long%20spout&aspect=1:1',
      description: 'Elegant copper watering can with precise pour spout.',
      bestseller: false,
    },
    {
      id: 9,
      name: 'Compost Bin - Kitchen Counter',
      category: 'Tools & Accessories',
      price: 1199,
      image: 'https://api.a0.dev/assets/image?text=Bamboo%20kitchen%20counter%20compost%20bin&aspect=1:1',
      description: 'Stylish bamboo compost container with charcoal filter.',
      bestseller: false,
    },
    {
      id: 10,
      name: 'Gardening Gloves',
      category: 'Tools & Accessories',
      price: 249,
      image: 'https://api.a0.dev/assets/image?text=Gardening%20gloves%20with%20rubber%20grip&aspect=1:1',
      description: 'Durable gloves with anti-slip grip for comfortable gardening.',
      bestseller: true,
    },
    {
      id: 11,
      name: 'Mini Hand Rake',
      category: 'Tools & Accessories',
      price: 179,
      image: 'https://api.a0.dev/assets/image?text=Mini%20hand%20rake%20for%20soil%20loosening&aspect=1:1',
      description: 'Compact rake ideal for loosening soil and removing weeds.',
      bestseller: false,
    },
    {
      id: 14,
      name: 'Bamboo Plant Stakes (Set of 10)',
      category: 'Tools & Accessories',
      price: 862,
      image: 'https://api.a0.dev/assets/image?text=Bamboo%20plant%20stakes%20bundle&aspect=1:1',
      description: 'Sustainable bamboo stakes to support growing plants.',
      bestseller: false,
    },
    {
      id: 15,
      name: 'Stainless Steel Pruning Shears',
      category: 'Tools & Accessories',
      price: 629,
      image: 'https://api.a0.dev/assets/image?text=Stainless%20steel%20pruning%20shears&aspect=1:1',
      description: 'Sharp, rust-resistant shears for clean and precise cuts.',
      bestseller: true,
    },

    // Seeds & Bulbs
    {
      id: 4,
      name: 'Organic Herb Seed Collection',
      category: 'Seeds & Bulbs',
      price: 1120,
      image: 'https://api.a0.dev/assets/image?text=Collection%20of%20organic%20herb%20seed%20packets&aspect=1:1',
      description: 'Collection of 6 culinary herb seeds for your kitchen garden.',
      bestseller: false,
    },
    {
      id: 21,
      name: 'Flower Bulb Mix - Spring Bloomers',
      category: 'Seeds & Bulbs',
      price: 899,
      image: 'https://api.a0.dev/assets/image?text=Spring%20flower%20bulb%20mix%20pack&aspect=1:1',
      description: 'A colorful mix of tulip, daffodil, and hyacinth bulbs.',
      bestseller: true,
    },
    {
      id: 22,
      name: 'Vegetable Seed Starter Kit',
      category: 'Seeds & Bulbs',
      price: 1050,
      image: 'https://api.a0.dev/assets/image?text=Vegetable%20seed%20starter%20kit%20with%20labels&aspect=1:1',
      description: 'Includes 10 essential vegetable seeds with starter trays.',
      bestseller: false,
    },
    {
      id: 23,
      name: 'Microgreens Growing Kit',
      category: 'Seeds & Bulbs',
      price: 680,
      image: 'https://api.a0.dev/assets/image?text=Microgreens%20growing%20kit%20with%20seeds%20and%20tray&aspect=1:1',
      description: 'Quick-growing microgreen seeds with biodegradable tray.',
      bestseller: true,
    },
    {
      id: 24,
      name: 'Sunflower Seed Pack - Giant Variety',
      category: 'Seeds & Bulbs',
      price: 299,
      image: 'https://api.a0.dev/assets/image?text=Giant%20sunflower%20seed%20packet&aspect=1:1',
      description: 'Grow towering sunflowers perfect for summer gardens.',
      bestseller: false,
    },
    {
      id: 25,
      name: 'Indoor Herb Garden Seed Set',
      category: 'Seeds & Bulbs',
      price: 725,
      image: 'https://api.a0.dev/assets/image?text=Indoor%20herb%20garden%20seed%20set&aspect=1:1',
      description: 'Includes seeds for basil, mint, parsley, and oregano.',
      bestseller: true,
    },

    // Plant Care
    {
      id: 6,
      name: 'Natural Pest Control Spray',
      category: 'Plant Care',
      price: 199,
      image: 'https://api.a0.dev/assets/image?text=Natural%20pest%20control%20spray%20bottle&aspect=1:1',
      description: 'Chemical-free solution to protect plants from common pests.',
      bestseller: true,
    },
    {
      id: 12,
      name: 'Self-Watering Spike Set',
      category: 'Plant Care',
      price: 329,
      image: 'https://api.a0.dev/assets/image?text=Self-watering%20spikes%20for%20plant%20pots&aspect=1:1',
      description: 'Automatic watering spikes perfect for busy plant lovers.',
      bestseller: true,
    },
    {
      id: 13,
      name: 'Soil Moisture Meter',
      category: 'Plant Care',
      price: 499,
      image: 'https://api.a0.dev/assets/image?text=Soil%20moisture%20meter%20digital%20display&aspect=1:1',
      description: 'Instantly checks soil moisture to avoid overwatering.',
      bestseller: true,
    },
    {
      id: 26,
      name: 'Organic Liquid Fertilizer',
      category: 'Plant Care',
      price: 389,
      image: 'https://api.a0.dev/assets/image?text=Organic%20liquid%20fertilizer%20bottle&aspect=1:1',
      description: 'Nutrient-rich organic feed to boost plant growth naturally.',
      bestseller: false,
    },
    {
      id: 27,
      name: 'Neem Oil Leaf Shine Spray',
      category: 'Plant Care',
      price: 249,
      image: 'https://api.a0.dev/assets/image?text=Neem%20oil%20plant%20spray%20bottle&aspect=1:1',
      description: 'Dual-action neem oil for pest control and leaf shine.',
      bestseller: true,
    },
    {
      id: 28,
      name: 'Plant Food Spikes - Indoor Plants',
      category: 'Plant Care',
      price: 315,
      image: 'https://api.a0.dev/assets/image?text=Plant%20food%20spikes%20for%20indoor%20plants&aspect=1:1',
      description: 'Slow-release food spikes for healthy, thriving plants.',
      bestseller: false,
    },
    {
      id: 29,
      name: 'Leaf Cleaning Brush',
      category: 'Plant Care',
      price: 149,
      image: 'https://api.a0.dev/assets/image?text=Soft%20brush%20for%20plant%20leaf%20cleaning&aspect=1:1',
      description: 'Soft bristle brush to remove dust and pests from leaves.',
      bestseller: false,
    },
    {
      id: 30,
      name: 'Root Growth Promoter',
      category: 'Plant Care',
      price: 289,
      image: 'https://api.a0.dev/assets/image?text=Root%20growth%20promoter%20for%20plants&aspect=1:1',
      description: 'Boosts root development and plant stability naturally.',
      bestseller: true,
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ['all', 'Soil & Fertilizers', 'Tools & Accessories', 'Pots & Planters', 'Seeds & Bulbs', 'Plant Care'];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(product => product.category === selectedCategory);

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(cartItems.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Shop Eco-Friendly Garden Supplies</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our curated collection of sustainable gardening supplies, from organic soils to handcrafted planters.
            All products are selected with the environment in mind.
          </p>
        </div>

        {/* Category Filter and Cart Button */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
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
                {category === 'all' ? 'All Products' : category}
              </button>
            ))}
          </div>
          <button 
            className="flex items-center bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-md transition-colors"
            onClick={() => setIsCartOpen(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})</span>
          </button>
        </div>

        {/* Products Grid - Updated for 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-[1.02]">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-42 object-cover"
                />
                {product.bestseller && (
                  <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                    Bestseller
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">{product.category}</span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-md font-bold text-green-700">{product.price.toFixed()}/-</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500">We couldn't find any products in this category. Please try another category.</p>
          </div>
        )}

        {/* Shopping Cart Modal */}
        {isCartOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
            <div className="bg-white w-full max-w-md h-full overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h3 className="text-xl font-medium text-gray-700 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 mb-6">Add some products to your cart to continue.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="divide-y divide-gray-200">
                      {cartItems.map(item => (
                        <div key={item.id} className="py-4 flex">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-20 h-20 object-cover rounded-md"
                          />
                          <div className="ml-4 flex-grow">
                            <h4 className="text-gray-800 font-medium">{item.name}</h4>
                            <p className="text-gray-600 text-sm">${item.price.toFixed(2)}</p>
                            <div className="flex items-center mt-2">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="text-gray-500 hover:text-gray-700"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="mx-2 w-8 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="text-gray-500 hover:text-gray-700"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-col justify-between items-end">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                            <span className="font-medium text-gray-800">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-gray-200 mt-6 pt-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Shipping</span>
                        <span className="font-medium">$5.99</span>
                      </div>
                      <div className="flex justify-between mb-6">
                        <span className="text-gray-600">Tax</span>
                        <span className="font-medium">${(cartTotal * 0.07).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${(cartTotal + 5.99 + cartTotal * 0.07).toFixed(2)}</span>
                      </div>

                      <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-medium transition-colors mt-6">
                        Proceed to Checkout
                      </button>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="w-full bg-transparent text-green-600 hover:text-green-700 py-3 rounded-md font-medium transition-colors mt-2"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}