import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiShoppingBag, FiHeart, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { addToCart } = useCart();

  // Get all product images
  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : ['https://via.placeholder.com/400?text=No+Image'];

  // Auto-rotate images when hovered
  useEffect(() => {
    let interval;
    if (isHovered && productImages.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isHovered, productImages.length]);

  const handlePrevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? productImages.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === productImages.length - 1 ? 0 : prev + 1));
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/400?text=No+Image';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/uploads')) return `http://localhost:8080${imagePath}`;
    return `http://localhost:8080/uploads/${imagePath}`;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleAddToWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toast.info(`${product.name} added to wishlist!`);
  };

  const currentImage = getImageUrl(productImages[currentImageIndex]);

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100">
        <img 
          src={currentImage}
          alt={product.name}
          className="w-full h-56 object-cover transition-transform duration-500"
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'transform 0.3s ease-in-out'
          }}
        />
        
        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-primary text-white px-2 py-0.5 rounded-md text-xs font-semibold z-10">
            -{product.discount}%
          </span>
        )}
        
        {/* Image Navigation Arrows */}
        {isHovered && productImages.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-lg transition-all z-10"
            >
              <FiChevronLeft size={16} />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-lg transition-all z-10"
            >
              <FiChevronRight size={16} />
            </button>
          </>
        )}
        
        {/* Image Indicators */}
        {productImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10">
            {productImages.map((_, idx) => (
              <div
                key={idx}
                className={`h-1 rounded-full transition-all duration-300 ${
                  currentImageIndex === idx
                    ? 'w-3 bg-primary'
                    : 'w-1 bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button 
            onClick={handleAddToWishlist}
            className="bg-white p-1.5 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <FiHeart size={14} />
          </button>
          <button 
            onClick={handleAddToCart}
            className="bg-white p-1.5 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <FiShoppingBag size={14} />
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-3">
        <h3 className="font-semibold text-sm mb-1 line-clamp-1 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-1">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} size={10} className={i < Math.floor(product.rating || 0) ? 'fill-current' : ''} />
            ))}
          </div>
          <span className="ml-1 text-xs text-gray-500">({product.reviewCount || 0})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-gray-900">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;