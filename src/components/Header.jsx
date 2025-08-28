import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-effect shadow-xl border-b border-white/20">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">🌱</span>
              </div>
              <div>
                <span className="text-2xl md:text-3xl font-bold text-gradient">Grow & Glow</span>
                <span className="ml-2 hidden lg:inline text-sm text-green-600 font-medium">Eco-Friendly Plant Nursery</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium text-lg hover:scale-105">
              🏠 Home
            </Link>
            <Link to="/catalog" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium text-lg hover:scale-105">
              🌿 Plant Catalog
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium text-lg hover:scale-105">
              📝 Gardening Tips
            </Link>
            <Link to="/shop" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium text-lg hover:scale-105">
              🛍️ Shop
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-emerald-600 transition-all duration-300 font-medium text-lg hover:scale-105">
              📞 Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-3 rounded-xl text-gray-700 hover:bg-green-100 transition-all duration-300 shadow-lg"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-6 pb-6 space-y-4 glass-effect rounded-2xl p-6 mt-4 shadow-xl">
            <Link 
              to="/" 
              className="block px-4 py-3 rounded-xl text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              🏠 Home
            </Link>
            <Link 
              to="/catalog" 
              className="block px-4 py-3 rounded-xl text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              🌿 Plant Catalog
            </Link>
            <Link 
              to="/blog" 
              className="block px-4 py-3 rounded-xl text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              📝 Gardening Tips
            </Link>
            <Link 
              to="/shop" 
              className="block px-4 py-3 rounded-xl text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              🛍️ Shop
            </Link>
            <Link 
              to="/contact" 
              className="block px-4 py-3 rounded-xl text-lg font-medium text-gray-700 hover:bg-green-50 hover:text-green-700 transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              📞 Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}