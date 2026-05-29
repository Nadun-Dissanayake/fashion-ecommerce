import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, User, LogOut, ShoppingCart, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const [cartCount, setCartCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get cart count from localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setCartCount(count);
    };

    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);
    
    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  // Don't show navbar on admin routes
  if (location.pathname.startsWith('/admin') || isAdmin) {
    return null;
  }

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      {/* <div className="hidden lg:block bg-gradient-to-r from-pink-700 to-pink-600 text-white text-xs">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span>✨ Free Shipping on orders over $50</span>
              <span>🎉 30-Day Money Back Guarantee</span>
              <span>💳 Secure Payments</span>
            </div>
            <div className="flex items-center gap-4">
              <select className="bg-transparent border-none text-xs cursor-pointer hover:text-pink-200 transition">
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
              </select>
              <span>📞 24/7 Support: +1 (234) 567-890</span>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Navbar - Solid Background Color */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-pink-700 shadow-lg py-2' 
          : 'bg-pink-600 shadow-md py-3'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-2 group"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center transform rotate-6 group-hover:rotate-0 transition-transform duration-300 shadow-md">
                <ShoppingBag className="w-4 h-4 text-pink-600" />
              </div>
              <span className="text-xl font-bold text-white">
                Exclusive
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'bg-white text-pink-600'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-64 px-4 py-2 pl-10 text-sm bg-white/10 border border-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/70"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70" size={16} />
              </form>

              {/* Cart */}
              <Link 
                to="/cart" 
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-pink-600 text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-pink-600 font-semibold text-sm">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-white">{user.name?.split(' ')[0]}</span>
                    <ChevronDown size={16} className={`text-white/70 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isProfileOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                      <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 z-50 border overflow-hidden animate-slideDown">
                        <div className="px-4 py-3 border-b bg-gradient-to-r from-pink-50 to-white">
                          <p className="font-semibold text-gray-800">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                        <Link 
                          to="/profile" 
                          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User size={16} className="text-gray-500" />
                          <span className="text-sm">My Profile</span>
                        </Link>
                        <Link 
                          to="/orders" 
                          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <ShoppingBag size={16} className="text-gray-500" />
                          <span className="text-sm">My Orders</span>
                        </Link>
                        <Link 
                          to="/wishlist" 
                          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <Heart size={16} className="text-gray-500" />
                          <span className="text-sm">Wishlist</span>
                        </Link>
                        <div className="border-t my-1"></div>
                        <button 
                          onClick={() => {
                            setIsProfileOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={16} />
                          <span className="text-sm">Logout</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2 text-sm font-semibold text-pink-600 bg-white rounded-full hover:shadow-lg transition-all duration-300"
                  >
                    Sign Up Free
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-16 bg-pink-600 z-40 overflow-y-auto animate-slideRight">
            <div className="container mx-auto px-4 py-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-4 py-3 pl-10 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/70"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70" size={18} />
                </div>
              </form>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-4 py-3 rounded-xl font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'bg-white text-pink-600'
                        : 'text-white hover:bg-white/10'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="border-t border-white/20 my-2"></div>
                
                {user ? (
                  <>
                    <div className="px-4 py-3 bg-white/10 rounded-xl">
                      <p className="font-semibold text-white">{user.name}</p>
                      <p className="text-xs text-white/70">{user.email}</p>
                    </div>
                    <Link 
                      to="/profile" 
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User size={18} />
                      <span>My Profile</span>
                    </Link>
                    <Link 
                      to="/orders" 
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag size={18} />
                      <span>My Orders</span>
                    </Link>
                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-white hover:bg-white/10"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <div className="space-y-3 p-4">
                    <Link
                      to="/login"
                      className="block w-full text-center px-4 py-3 rounded-xl font-semibold text-pink-600 bg-white hover:shadow-lg transition-all"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full text-center px-4 py-3 rounded-xl font-semibold text-white border border-white hover:bg-white/10 transition-all"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Create Free Account
                    </Link>
                  </div>
                )}
                
                {/* Mobile Cart */}
                <Link
                  to="/cart"
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-white hover:bg-white/10"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart size={18} />
                    <span>Cart</span>
                  </div>
                  {cartCount > 0 && (
                    <span className="bg-yellow-400 text-pink-600 text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </nav>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.2s ease-out;
        }
        
        .animate-slideRight {
          animation: slideRight 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default Navbar;