import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="gradient-bg text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 to-transparent"></div>
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                <span className="text-lg">🌱</span>
              </div>
              <h3 className="text-xl font-bold">About Grow & Glow</h3>
            </div>
            <p className="text-green-100 leading-relaxed">
              We are committed to providing eco-friendly plants and gardening solutions
              that promote sustainability and environmental consciousness.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">🔗 Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-green-100 hover:text-white transition-all duration-300 hover:translate-x-2 block">🏠 Home</Link></li>
              <li><Link to="/catalog" className="text-green-100 hover:text-white transition-all duration-300 hover:translate-x-2 block">🌿 Plant Catalog</Link></li>
              <li><Link to="/blog" className="text-green-100 hover:text-white transition-all duration-300 hover:translate-x-2 block">📝 Gardening Tips</Link></li>
              <li><Link to="/shop" className="text-green-100 hover:text-white transition-all duration-300 hover:translate-x-2 block">🛍️ Shop</Link></li>
              <li><Link to="/contact" className="text-green-100 hover:text-white transition-all duration-300 hover:translate-x-2 block">📞 Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">📍 Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 mt-1 text-green-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-green-100 group-hover:text-white transition-colors">Aurangabad, Maharashtra, India</span>
              </li>
              <li className="flex items-start group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 mt-1 text-green-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-green-100 group-hover:text-white transition-colors">contact@GrowandGlow.com</span>
              </li>
              <li className="flex items-start group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 mt-1 text-green-300 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-green-100 group-hover:text-white transition-colors">9518959193</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-6">📧 Newsletter</h3>
            <p className="text-green-100 mb-6 leading-relaxed">Subscribe for gardening tips and special offers.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email" 
                className="px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all duration-300"
              />
              <button 
                type="submit" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                ✉️ Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-green-700/50 mt-12 pt-8 text-center">
          <p className="text-green-200 text-lg">
            &copy; {new Date().getFullYear()} Grow & Glow. All rights reserved. Made with 💚 for nature lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}