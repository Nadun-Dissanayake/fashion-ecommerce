import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  FiStar, 
  FiTruck, 
  FiRefreshCw, 
  FiShoppingCart, 
  FiHeart, 
  FiShare2,
  FiMinus,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiZoomIn,
  FiX
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';

// Inside component
// const { addToCart } = useCart();

const handleAddToCart = () => {
  addToCart(product, quantity, selectedColor, selectedSize);
};

const ProductDetail = () => {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProductDetails();
    }
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProductById(id);
      console.log('Product details:', response.data);
      setProduct(response.data);
      
      // Set default selected color and size if available
      if (response.data.colors && response.data.colors.length > 0) {
        setSelectedColor(response.data.colors[0]);
      }
      if (response.data.sizes && response.data.sizes.length > 0) {
        setSelectedSize(response.data.sizes[0]);
      }
      
      // Fetch related products (same category)
      if (response.data.category) {
        const relatedResponse = await productAPI.getProductsByCategory(response.data.category);
        // Filter out current product and take first 4
        const related = relatedResponse.data.filter(p => p.id !== parseInt(id)).slice(0, 4);
        setRelatedProducts(related);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    const item = {
      ...product,
      selectedColor,
      selectedSize,
      quantity
    };
    toast.success(`${quantity} × ${product.name} added to cart!`);
    
    // Save to localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = existingCart.find(i => i.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
      localStorage.setItem('cart', JSON.stringify(existingCart));
    } else {
      localStorage.setItem('cart', JSON.stringify([...existingCart, item]));
    }
    
    // Trigger cart update event
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const handleAddToWishlist = () => {
    toast.info(`${product.name} added to wishlist!`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.shortDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const handlePreviousImage = () => {
    setSelectedImage((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://via.placeholder.com/400?text=No+Image';
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/uploads')) return `http://localhost:8080${imagePath}`;
    return `http://localhost:8080/uploads/${imagePath}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* <Header /> */}
        <div className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        {/* <Header /> */}
        <div className="flex-grow flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/shop" className="text-primary hover:underline">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Prepare images array
  const productImages = product.images && product.images.length > 0 
    ? product.images 
    : ['https://via.placeholder.com/600?text=No+Image'];

  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <span className="mx-2">/</span>
            <Link to={`/category/${product.category?.toLowerCase()}`} className="hover:text-primary">
              {product.category || 'Products'}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images Gallery */}
            <div>
              {/* Main Image */}
              <div className="relative mb-4">
                <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-square">
                  <img
                    src={getImageUrl(productImages[selectedImage])}
                    alt={product.name}
                    className="w-full h-full object-cover cursor-zoom-in"
                    onClick={() => setIsZoomOpen(true)}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/600?text=Image+Not+Found';
                    }}
                  />
                  
                  {/* Navigation Arrows */}
                  {productImages.length > 1 && (
                    <>
                      <button
                        onClick={handlePreviousImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
                      >
                        <FiChevronLeft size={20} />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
                      >
                        <FiChevronRight size={20} />
                      </button>
                    </>
                  )}
                  
                  {/* Zoom Button */}
                  <button
                    onClick={() => setIsZoomOpen(true)}
                    className="absolute bottom-2 right-2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
                  >
                    <FiZoomIn size={20} />
                  </button>
                </div>
              </div>

              {/* Thumbnail Images */}
              {productImages.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index 
                          ? 'border-primary ring-2 ring-primary/20' 
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img
                        src={getImageUrl(image)}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full aspect-square object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                        }}
                      />
                      {selectedImage === index && (
                        <div className="absolute inset-0 bg-primary/10"></div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating || 0) ? 'fill-current' : ''}
                    />
                  ))}
                </div>
                <span className="text-gray-600 ml-2">
                  {product.rating || 0} ({product.reviewCount || 0} Reviews)
                </span>
                <span className={`ml-4 px-2 py-1 rounded text-sm font-medium ${
                  product.inStock !== false 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock !== false ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-bold text-gray-900">
                  ${product.price}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="ml-2 text-xl md:text-2xl text-gray-400 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.discount > 0 && (
                  <span className="ml-2 text-green-600 font-semibold">
                    Save {product.discount}%
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-gray-600 mb-8 leading-relaxed">
                {product.shortDescription || product.fullDescription?.substring(0, 200) || 'No description available'}
              </p>

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-3">Key Features:</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-gray-600">
                        <span className="text-primary mr-2">✓</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Colors */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3">Colors:</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                          selectedColor === color
                            ? 'border-primary bg-primary text-white'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-3">Size:</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-5 py-2 border-2 rounded-lg font-medium transition-all ${
                          selectedSize === size
                            ? 'border-primary bg-primary text-white'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Actions */}
              <div className="mb-8">
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-l-lg transition-colors"
                    >
                      <FiMinus size={16} />
                    </button>
                    <span className="px-6 py-3 font-medium min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-r-lg transition-colors"
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    disabled={product.inStock === false}
                    className="flex-1 bg-primary hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    <FiShoppingCart size={20} />
                    Add To Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    disabled={product.inStock === false}
                    className="flex-1 bg-secondary hover:bg-gray-800 text-white py-3 px-6 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Buy Now
                  </button>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleAddToWishlist}
                    className="flex items-center text-gray-600 hover:text-primary transition-colors"
                  >
                    <FiHeart className="mr-2" size={20} />
                    Add to Wishlist
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center text-gray-600 hover:text-primary transition-colors"
                  >
                    <FiShare2 className="mr-2" size={20} />
                    Share
                  </button>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <FiTruck className="text-primary mr-3 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold">Free Delivery</h4>
                      <p className="text-sm text-gray-600">
                        {product.freeShipping ? 'Free shipping on this item' : 'Shipping calculated at checkout'}
                      </p>
                      {product.estimatedDays && (
                        <p className="text-sm text-gray-500 mt-1">
                          Estimated delivery: {product.estimatedDays} business days
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <FiRefreshCw className="text-primary mr-3 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold">Return Delivery</h4>
                      <p className="text-sm text-gray-600">Free 30 Days Delivery Returns</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full Description */}
          {product.fullDescription && (
            <div className="mt-12 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-4">Product Description</h2>
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: product.fullDescription }}
              />
            </div>
          )}

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-8 border-t">
              <h2 className="text-2xl md:text-3xl font-bold mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <div key={relatedProduct.id} className="group">
                    <Link to={`/product/${relatedProduct.id}`}>
                      <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-100">
                        <img
                          src={getImageUrl(relatedProduct.images?.[0])}
                          alt={relatedProduct.name}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/300?text=No+Image';
                          }}
                        />
                        {relatedProduct.discount > 0 && (
                          <span className="absolute top-4 left-4 bg-primary text-white px-2 py-1 rounded text-sm font-semibold">
                            -{relatedProduct.discount}%
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              size={16}
                              className={i < Math.floor(relatedProduct.rating || 0) ? 'fill-current' : ''}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">
                          ({relatedProduct.reviewCount || 0})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">
                          ${relatedProduct.price}
                        </span>
                        {relatedProduct.originalPrice && relatedProduct.originalPrice > relatedProduct.price && (
                          <span className="text-gray-400 line-through">
                            ${relatedProduct.originalPrice}
                          </span>
                        )}
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Fullscreen Zoom Modal */}
      {isZoomOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setIsZoomOpen(false)}>
          <button
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <FiX size={32} />
          </button>
          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={getImageUrl(productImages[selectedImage])}
              alt={product.name}
              className="w-full h-auto max-h-[90vh] object-contain"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800?text=Image+Not+Found';
              }}
            />
            
            {/* Zoom Navigation */}
            {productImages.length > 1 && (
              <>
                <button
                  onClick={handlePreviousImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-3 transition-all"
                >
                  <FiChevronLeft size={24} className="text-white" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 rounded-full p-3 transition-all"
                >
                  <FiChevronRight size={24} className="text-white" />
                </button>
              </>
            )}
            
            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {selectedImage + 1} / {productImages.length}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;