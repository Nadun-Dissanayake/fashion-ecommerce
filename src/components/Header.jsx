import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FiUser, 
  FiSearch, 
  FiShoppingCart, 
  FiLogOut, 
  FiPackage, 
  FiHeart, 
  FiSettings, 
  FiChevronDown,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { toast } from 'react-toastify';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  
  // Get current user from localStorage
  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = currentUser?.role === 'ADMIN';

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get cart items from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    
    // Listen for cart updates
    const handleCartUpdate = () => {
      const updatedCart = localStorage.getItem('cart');
      if (updatedCart) {
        setCartItems(JSON.parse(updatedCart));
      }
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    toast.success('Logged out successfully');
    navigate('/login');
    setIsProfileMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Contact', path: '/contact' },
    { name: 'About', path: '/about' }
  ];

  return (
    // <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
    //   scrolled ? 'shadow-lg' : 'shadow-md'
    // }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold text-secondary hover:text-primary transition-colors flex items-center gap-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Exclusive
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-secondary hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-secondary hover:text-primary transition-colors font-medium"
              >
                Admin Panel
              </Link>
            )}
            {currentUser && !isAdmin && (
              <Link
                to="/orders"
                className="text-secondary hover:text-primary transition-colors font-medium"
              >
                My Orders
              </Link>
            )}
          </nav>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100 rounded-md px-4 py-2 flex-1 max-w-md mx-8">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="bg-transparent ml-2 w-full focus:outline-none text-sm"
            />
          </form>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            {/* User Menu */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 text-secondary hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
                >
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <FiUser className="text-primary" size={18} />
                  </div>
                  <span className="font-medium">{currentUser.name?.split(' ')[0]}</span>
                  <FiChevronDown size={16} className={`transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile Dropdown */}
                {isProfileMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setIsProfileMenuOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50 border">
                      <div className="px-4 py-3 border-b">
                        <p className="font-semibold">{currentUser.name}</p>
                        <p className="text-sm text-gray-600">{currentUser.email}</p>
                      </div>
                      
                      <Link
                        to="/profile"
                        className="flex items-center px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        <FiUser className="mr-3 text-gray-600" size={18} />
                        <span>Dashboard</span>
                      </Link>
                      
                      <Link
                        to="/profile/orders"
                        className="flex items-center px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        <FiPackage className="mr-3 text-gray-600" size={18} />
                        <span>My Orders</span>
                        {cartItems.length > 0 && (
                          <span className="ml-auto bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {cartItems.length}
                          </span>
                        )}
                      </Link>
                      
                      <Link
                        to="/profile/wishlist"
                        className="flex items-center px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        <FiHeart className="mr-3 text-gray-600" size={18} />
                        <span>Wishlist</span>
                      </Link>
                      
                      <Link
                        to="/profile/settings"
                        className="flex items-center px-4 py-2 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsProfileMenuOpen(false)}
                      >
                        <FiSettings className="mr-3 text-gray-600" size={18} />
                        <span>Settings</span>
                      </Link>
                      
                      <div className="border-t my-2"></div>
                      
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <FiLogOut className="mr-3" size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="flex items-center gap-2 text-secondary hover:text-primary transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
                >
                  <FiUser size={18} />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="bg-primary hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Cart Icon */}
            <button 
              onClick={() => navigate('/cart')}
              className="p-2 hover:bg-gray-100 rounded-full relative transition-colors"
            >
              <FiShoppingCart size={22} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <form onSubmit={handleSearch} className="md:hidden pb-4">
          <div className="flex items-center bg-gray-100 rounded-md px-4 py-2">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="bg-transparent ml-2 w-full focus:outline-none text-sm"
            />
          </div>
        </form>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="py-4">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                
                {currentUser && !isAdmin && (
                  <Link
                    to="/orders"
                    className="text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                )}
                
                <div className="border-t my-2 pt-2"></div>
                
                {currentUser ? (
                  <>
                    <div className="px-4 py-3 bg-gray-50 rounded-lg">
                      <p className="font-semibold">Hi, {currentUser.name}</p>
                      <p className="text-sm text-gray-600">{currentUser.email}</p>
                    </div>
                    
                    <Link
                      to="/profile"
                      className="flex items-center text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiUser className="mr-3" size={18} />
                      <span>Dashboard</span>
                    </Link>
                    
                    <Link
                      to="/profile/orders"
                      className="flex items-center text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiPackage className="mr-3" size={18} />
                      <span>My Orders</span>
                    </Link>
                    
                    <Link
                      to="/profile/wishlist"
                      className="flex items-center text-secondary hover:text-primary hover:bg-gray-50 px-4 py-3 rounded-lg transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiHeart className="mr-3" size={18} />
                      <span>Wishlist</span>
                    </Link>
                    
                    <button
                      onClick={handleLogout}
                      className="flex items-center text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg transition-colors w-full text-left"
                    >
                      <FiLogOut className="mr-3" size={18} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-3">
                    <Link
                      to="/login"
                      className="flex items-center justify-center bg-primary text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <FiUser className="mr-2" size={18} />
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className="flex items-center justify-center border-2 border-primary text-primary hover:bg-primary hover:text-white px-4 py-3 rounded-lg font-semibold transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
                
                {/* Mobile Cart */}
                <div className="border-t mt-2 pt-2">
                  <button 
                    onClick={() => {
                      navigate('/cart');
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between w-full px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="flex items-center">
                      <FiShoppingCart size={20} />
                      <span className="ml-3 font-medium">Cart</span>
                    </div>
                    {cartItemCount > 0 && (
                      <span className="bg-primary text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </button>
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    // </header>
  );
};

export default Header;