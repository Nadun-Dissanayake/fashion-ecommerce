import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  FiTruck, 
  FiRefreshCw, 
  FiShield, 
  FiCreditCard,
  FiStar,
  FiShoppingBag,
  FiHeart,
  FiArrowRight
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';  
import { productAPI } from '../services/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAllProducts();
      console.log('Fetched products:', response.data);
      setFeaturedProducts(response.data.slice(0, 8));
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    toast.info(`${product.name} added to wishlist!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section - Reduced Height with Background Image */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=600&fit=crop"
            alt="Shopping Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        
        <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-block bg-primary/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Summer Sale 2024
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Discover Amazing Products at <span className="text-primary">Exclusive</span> Prices
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-200">
              Shop the latest trends in electronics, fashion, and more. 
              Enjoy premium quality with unbeatable prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/shop" 
                className="bg-primary hover:bg-red-600 text-white px-8 py-3 rounded-md text-lg font-semibold text-center transition-colors inline-flex items-center justify-center gap-2 group"
              >
                Shop Now
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/categories" 
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-3 rounded-md text-lg font-semibold text-center transition-colors border border-white/20"
              >
                Browse Categories
              </Link>
            </div>
            
            {/* Stats */}
            <div className="flex gap-6 mt-8 pt-4">
              <div>
                <p className="text-2xl font-bold">500+</p>
                <p className="text-sm text-gray-300">Products</p>
              </div>
              <div className="w-px h-10 bg-white/30"></div>
              <div>
                <p className="text-2xl font-bold">50k+</p>
                <p className="text-sm text-gray-300">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-white/30"></div>
              <div>
                <p className="text-2xl font-bold">30+</p>
                <p className="text-sm text-gray-300">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-full mb-3">
                <FiTruck className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-1">Free Shipping</h3>
              <p className="text-gray-500 text-sm">Free delivery for orders above $50</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-full mb-3">
                <FiRefreshCw className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-1">Easy Returns</h3>
              <p className="text-gray-500 text-sm">30-day return policy</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-full mb-3">
                <FiShield className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-1">Secure Payment</h3>
              <p className="text-gray-500 text-sm">100% secure payment processing</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-3 rounded-full mb-3">
                <FiCreditCard className="text-primary" size={28} />
              </div>
              <h3 className="text-lg font-bold mb-1">Best Price</h3>
              <p className="text-gray-500 text-sm">Guaranteed best prices online</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {/* Featured Products */}
<section className="py-16">
  <div className="container mx-auto px-4">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Featured Products</h2>
        <p className="text-gray-500">Check out our most popular items</p>
      </div>
      <Link to="/shop" className="text-primary hover:text-red-600 font-semibold inline-flex items-center gap-1">
        View All
        <FiArrowRight size={16} />
      </Link>
    </div>

    {/* 5 products per row on large screens */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
  {featuredProducts.map((product) => (
    <ProductCard key={product.id} product={product} />
  ))}
</div>
  </div>
</section>

      {/* Newsletter Section */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Stay Updated</h2>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">
            Subscribe to our newsletter and get 10% off your first order.
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-primary hover:bg-red-600 px-6 py-2 rounded-r-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;