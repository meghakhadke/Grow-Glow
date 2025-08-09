import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function BlogPage() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      title: 'How to Care for Indoor Plants During Winter',
      excerpt: 'Learn the essential tips to keep your indoor plants thriving during the cold winter months.',
      date: 'July 10, 2025',
      author: 'Riya Patil',
      category: 'Indoor Plants',
      image: 'https://api.a0.dev/assets/image?text=Indoor%20plants%20in%20winter%20with%20warm%20lighting&aspect=16:9',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Sustainable Gardening Practices for Beginners',
      excerpt: 'Discover eco-friendly gardening methods that help conserve resources and protect the environment.',
      date: 'July 5, 2025',
      author: 'Ram Modi',
      category: 'Sustainability',
      image: 'https://api.a0.dev/assets/image?text=Sustainable%20garden%20with%20compost%20and%20rainwater%20collection&aspect=16:9',
      readTime: '8 min read',
    },
    {
      id: 3,
      title: 'The Benefits of Growing Your Own Herbs',
      excerpt: 'Why growing your own herbs can improve your cooking, health, and connection to nature.',
      date: 'June 28, 2025',
      author: 'Sophia',
      category: 'Herbs',
      image: 'https://api.a0.dev/assets/image?text=Fresh%20herbs%20growing%20in%20garden%20pots&aspect=16:9',
      readTime: '6 min read',
    },
    {
      id: 4,
      title: 'Creating a Drought-Resistant Garden',
      excerpt: 'How to design and maintain a beautiful garden that thrives with minimal water consumption.',
      date: 'June 20, 2025',
      author: 'Anju Sethi',
      category: 'Outdoor Plants',
      image: 'https://api.a0.dev/assets/image?text=Drought-resistant%20garden%20with%20succulents%20and%20native%20plants&aspect=16:9',
      readTime: '7 min read',
    },
    {
      id: 5,
      title: 'The Art of Bonsai: A Beginner\'s Guide',
      excerpt: 'Introduction to the ancient practice of bonsai and how to start your own miniature tree.',
      date: 'June 15, 2025',
      author: 'Sumit Sharma',
      category: 'Specialty',
      image: 'https://api.a0.dev/assets/image?text=Bonsai%20tree%20in%20ceramic%20pot%20on%20wooden%20table&aspect=16:9',
      readTime: '10 min read',
    },
    {
      id: 6,
      title: 'Composting 101: Turn Waste into Garden Gold',
      excerpt: 'A step-by-step guide to creating nutrient-rich compost from your kitchen and garden waste.',
      date: 'June 8, 2025',
      author: 'Megha Khadke',
      category: 'Sustainability',
      image: 'https://api.a0.dev/assets/image?text=Compost%20bin%20with%20organic%20matter%20and%20garden%20tools&aspect=16:9',
      readTime: '9 min read',
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'Indoor Plants', 'Outdoor Plants', 'Herbs', 'Sustainability', 'Specialty'];
  
  const filteredArticles = selectedCategory === 'all'
    ? articles
    : articles.filter(article => article.category === selectedCategory);

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">Gardening Tips & Articles</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our collection of gardening articles, tips, and sustainable practices to help your plants thrive
            while supporting the environment.
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-12">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src="https://api.a0.dev/assets/image?text=Person%20gardening%20with%20eco-friendly%20tools%20and%20organic%20soil&aspect=4:3" 
                alt="Featured Article" 
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
              <span className="text-green-600 font-medium text-sm mb-2">FEATURED ARTICLE</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                The Complete Guide to Organic Gardening
              </h2>
              <p className="text-gray-600 mb-6">
                Discover how to create a thriving garden using organic methods that work with nature, not against it. 
                This comprehensive guide covers soil health, natural pest control, companion planting, and more.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-6">
                <span>By Atish Bhurevar</span>
                <span className="mx-2">•</span>
                <span>July 12, 2025</span>
                <span className="mx-2">•</span>
                <span>15 min read</span>
              </div>
              <Link 
                to="/blog/organic-gardening" 
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition-colors self-start"
              >
                Read Article
              </Link>
            </div>
          </div>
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
              {category === 'all' ? 'All Articles' : category}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map(article => (
            <div key={article.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:scale-[1.02]">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium text-green-600">{article.category}</span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    <span>By {article.author}</span>
                    <span className="mx-2">•</span>
                    <span>{article.date}</span>
                  </div>
                  <Link 
                    to={`/blog/${article.id}`} 
                    className="text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-700 mb-2">No articles found</h3>
            <p className="text-gray-500">We couldn't find any articles in this category. Please try another category.</p>
          </div>
        )}

        {/* Newsletter */}
        <div className="mt-16 bg-green-50 rounded-lg p-8 md:p-12">
          <div className="md:flex items-center justify-between">
            <div className="md:w-2/3 mb-6 md:mb-0">
              <h3 className="text-xl md:text-2xl font-bold text-green-800 mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-gray-600">
                Get the latest gardening tips, seasonal guides, and sustainable practices delivered to your inbox.
              </p>
            </div>
            <div className="md:w-1/3">
              <form className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-4 py-3 rounded-md text-gray-800 flex-grow focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button 
                  type="submit" 
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}