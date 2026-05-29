import React, { useState, useRef, useEffect } from 'react';
import { Plus, Edit, Trash2, Search, X, Palette, Ruler, Upload, GripVertical } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import toast from 'react-hot-toast';
import { adminAPI, uploadAPI } from '../../services/api';

const ProductsTab = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newSize, setNewSize] = useState('');
  const [newColor, setNewColor] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef(null);
  
  const [newProduct, setNewProduct] = useState({ 
    name: '', 
    price: '', 
    stockQuantity: '', 
    category: '',
    brand: '',
    sku: '',
    description: '',
    fullDescription: '',
    images: [],
    sizes: [],
    colors: [],
    features: [],
    inStock: true,
    freeShipping: true,
    estimatedDays: '3-5'
  });

  // Fetch products on load
  useEffect(() => {
    fetchProducts();
  }, []);

  // Add this helper function at the top of your component
const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  
  // If it's already a full URL, return it
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // If it starts with /uploads, add the base URL
  if (imagePath.startsWith('/uploads')) {
    return `http://localhost:8080${imagePath}`;
  }
  
  // Default: assume it's a filename in uploads directory
  return `http://localhost:8080/uploads/${imagePath}`;
};

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllProducts();
      console.log('Fetched products:', response.data);
      setProducts(response.data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Quill editor modules
  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['link', 'image'],
      ['clean']
    ],
  };

  const quillFormats = [
    'header', 'bold', 'italic', 'underline', 'strike',
    'color', 'background', 'list', 'bullet',
    'indent', 'align', 'link', 'image'
  ];

  const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  
  const colorOptions = [
    { name: 'Red', code: '#EF4444' },
    { name: 'Blue', code: '#3B82F6' },
    { name: 'Green', code: '#10B981' },
    { name: 'Yellow', code: '#F59E0B' },
    { name: 'Purple', code: '#8B5CF6' },
    { name: 'Pink', code: '#EC4899' },
    { name: 'Black', code: '#000000' },
    { name: 'White', code: '#FFFFFF' },
    { name: 'Gray', code: '#6B7280' },
    { name: 'Navy', code: '#1E3A8A' },
    { name: 'Brown', code: '#8B4513' },
    { name: 'Orange', code: '#F97316' }
  ];

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    
    if (newProduct.images.length + files.length > 5) {
      toast.error(`You can only upload up to 5 images. Current: ${newProduct.images.length}`);
      return;
    }

    setUploadingImage(true);
    const uploadedImages = [...newProduct.images];

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not an image file`);
        continue;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} should be less than 5MB`);
        continue;
      }

      try {
        // Upload to server
        const response = await uploadAPI.uploadImage(file);
        uploadedImages.push(response.url);
        setNewProduct({ ...newProduct, images: [...uploadedImages] });
      } catch (error) {
        console.error('Upload error:', error);
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    
    setUploadingImage(false);
    if (files.length > 0 && uploadedImages.length > newProduct.images.length) {
      toast.success(`${files.length} image(s) uploaded successfully!`);
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = (index) => {
    const updatedImages = newProduct.images.filter((_, i) => i !== index);
    setNewProduct({ ...newProduct, images: updatedImages });
    toast.success('Image removed');
  };

  const handleAddSize = () => {
    if (newSize && !newProduct.sizes.includes(newSize)) {
      setNewProduct({
        ...newProduct,
        sizes: [...newProduct.sizes, newSize]
      });
      setNewSize('');
    }
  };

  const handleRemoveSize = (size) => {
    setNewProduct({
      ...newProduct,
      sizes: newProduct.sizes.filter(s => s !== size)
    });
  };

  const handleAddColor = () => {
    if (newColor && !newProduct.colors.includes(newColor)) {
      setNewProduct({
        ...newProduct,
        colors: [...newProduct.colors, newColor]
      });
      setNewColor('');
    }
  };

  const handleRemoveColor = (color) => {
    setNewProduct({
      ...newProduct,
      colors: newProduct.colors.filter(c => c !== color)
    });
  };

  const handleAddFeature = () => {
    if (newFeature && !newProduct.features.includes(newFeature)) {
      setNewProduct({
        ...newProduct,
        features: [...newProduct.features, newFeature]
      });
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (feature) => {
    setNewProduct({
      ...newProduct,
      features: newProduct.features.filter(f => f !== feature)
    });
  };

  const handleAddProduct = async () => {
    // Validate required fields
    if (!newProduct.name || !newProduct.price || !newProduct.stockQuantity) {
      toast.error('Please fill all required fields');
      return;
    }
    
    if (newProduct.images.length === 0) {
      toast.error('Please add at least one product image');
      return;
    }
    
    try {
      const productData = {
        name: newProduct.name,
        category: newProduct.category,
        brand: newProduct.brand,
        sku: newProduct.sku || `SKU-${Date.now()}`,
        price: parseFloat(newProduct.price),
        originalPrice: parseFloat(newProduct.originalPrice) || null,
        discount: newProduct.discount ? parseInt(newProduct.discount) : 0,
        rating: 4.5,
        reviewCount: 0,
        inStock: newProduct.inStock,
        stockQuantity: parseInt(newProduct.stockQuantity),
        shortDescription: newProduct.description?.substring(0, 200) || '',
        fullDescription: newProduct.fullDescription || newProduct.description || '',
        estimatedDays: newProduct.estimatedDays || '3-5',
        freeShipping: newProduct.freeShipping,
        shippingWeight: '0.5',
        sizes: newProduct.sizes,
        colors: newProduct.colors,
        features: newProduct.features,
        images: newProduct.images,
        metaTitle: newProduct.name,
        metaDescription: newProduct.description?.substring(0, 160) || '',
        tags: [newProduct.category]
      };
      
      console.log('Sending product data:', productData);
      const response = await adminAPI.createProduct(productData);
      console.log('Product created:', response.data);
      
      setProducts([response.data, ...products]);
      resetForm();
      setShowAddForm(false);
      toast.success('Product added successfully!');
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error(error.response?.data?.message || 'Failed to add product');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || '',
      discount: product.discount || '',
      stockQuantity: product.stockQuantity,
      category: product.category || '',
      brand: product.brand || '',
      sku: product.sku || '',
      description: product.shortDescription || '',
      fullDescription: product.fullDescription || '',
      images: product.images || [],
      sizes: product.sizes || [],
      colors: product.colors || [],
      features: product.features || [],
      inStock: product.inStock,
      freeShipping: product.freeShipping,
      estimatedDays: product.estimatedDays || '3-5'
    });
    setShowAddForm(true);
  };

  const handleUpdateProduct = async () => {
    try {
      const productData = {
        name: newProduct.name,
        category: newProduct.category,
        brand: newProduct.brand,
        sku: newProduct.sku,
        price: parseFloat(newProduct.price),
        originalPrice: parseFloat(newProduct.originalPrice) || null,
        discount: newProduct.discount ? parseInt(newProduct.discount) : 0,
        inStock: newProduct.inStock,
        stockQuantity: parseInt(newProduct.stockQuantity),
        shortDescription: newProduct.description?.substring(0, 200) || '',
        fullDescription: newProduct.fullDescription || newProduct.description || '',
        estimatedDays: newProduct.estimatedDays,
        freeShipping: newProduct.freeShipping,
        sizes: newProduct.sizes,
        colors: newProduct.colors,
        features: newProduct.features,
        images: newProduct.images
      };
      
      const response = await adminAPI.updateProduct(editingProduct.id, productData);
      setProducts(products.map(p => p.id === editingProduct.id ? response.data : p));
      resetForm();
      setShowAddForm(false);
      setEditingProduct(null);
      toast.success('Product updated successfully!');
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error(error.response?.data?.message || 'Failed to update product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await adminAPI.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        toast.success('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Failed to delete product');
      }
    }
  };

  const resetForm = () => {
    setNewProduct({ 
      name: '', 
      price: '', 
      originalPrice: '',
      discount: '',
      stockQuantity: '', 
      category: '',
      brand: '',
      sku: '',
      description: '',
      fullDescription: '',
      images: [],
      sizes: [],
      colors: [],
      features: [],
      inStock: true,
      freeShipping: true,
      estimatedDays: '3-5'
    });
    setNewSize('');
    setNewColor('');
    setNewFeature('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const filteredProducts = products.filter(product =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-80 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowAddForm(true);
            setEditingProduct(null);
          }}
          className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Product
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-gray-50 rounded-lg mb-6 border overflow-hidden">
          <div className="bg-gray-100 px-6 py-3 border-b">
            <h3 className="text-xl font-semibold">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h3>
          </div>
          
          <div className="p-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="Enter category"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  placeholder="Enter brand"
                  value={newProduct.brand}
                  onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SKU (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter SKU"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct({...newProduct, sku: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price *
                </label>
                <input
                  type="number"
                  placeholder="Enter price"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Original Price (Optional)
                </label>
                <input
                  type="number"
                  placeholder="Enter original price"
                  value={newProduct.originalPrice}
                  onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  placeholder="Enter discount"
                  value={newProduct.discount}
                  onChange={(e) => setNewProduct({...newProduct, discount: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  placeholder="Enter stock quantity"
                  value={newProduct.stockQuantity}
                  onChange={(e) => setNewProduct({...newProduct, stockQuantity: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estimated Delivery Days
                </label>
                <input
                  type="text"
                  placeholder="e.g., 3-5"
                  value={newProduct.estimatedDays}
                  onChange={(e) => setNewProduct({...newProduct, estimatedDays: e.target.value})}
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newProduct.inStock}
                    onChange={(e) => setNewProduct({...newProduct, inStock: e.target.checked})}
                    className="w-4 h-4 text-pink-600"
                  />
                  <span className="text-sm">In Stock</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newProduct.freeShipping}
                    onChange={(e) => setNewProduct({...newProduct, freeShipping: e.target.checked})}
                    className="w-4 h-4 text-pink-600"
                  />
                  <span className="text-sm">Free Shipping</span>
                </label>
              </div>
              
              {/* Image Upload */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product Images (Max 5) *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center mb-4">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                    id="imageUpload"
                    disabled={uploadingImage}
                  />
                  <label
                    htmlFor="imageUpload"
                    className={`flex flex-col items-center justify-center cursor-pointer ${uploadingImage ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Upload className="w-12 h-12 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500">Click to upload images</span>
                    <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB each (Max 5 images)</span>
                  </label>
                  
                  {uploadingImage && (
                    <div className="mt-2 text-sm text-blue-600">Uploading...</div>
                  )}
                </div>

                {/* Image Gallery */}
                {newProduct.images.length > 0 && (
                  <div className="grid grid-cols-5 gap-4">
                    {newProduct.images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img 
                          src={getImageUrl(image)} 
                          alt={`Product ${index + 1}`} 
                          className="w-full h-24 object-cover rounded-lg border-2 border-gray-200"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%23cccccc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3C/rect%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3C/circle%3E%3Cpolyline points="21 15 16 10 5 21"%3E%3C/polyline%3E%3C/svg%3E';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sizes Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Available Sizes
              </label>
              <div className="flex gap-2 mb-3">
                <select
                  value={newSize}
                  onChange={(e) => setNewSize(e.target.value)}
                  className="flex-1 border rounded-lg p-2"
                >
                  <option value="">Select size</option>
                  {sizeOptions.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                <button
                  onClick={handleAddSize}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {newProduct.sizes.map((size, idx) => (
                  <span key={idx} className="inline-flex items-center gap-2 px-3 py-1 bg-gray-200 rounded-full text-sm">
                    {size}
                    <button onClick={() => handleRemoveSize(size)} className="text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Colors Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Available Colors
              </label>
              <div className="flex gap-2 mb-3">
                <select
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="flex-1 border rounded-lg p-2"
                >
                  <option value="">Select color</option>
                  {colorOptions.map(color => (
                    <option key={color.name} value={color.name}>{color.name}</option>
                  ))}
                </select>
                <button
                  onClick={handleAddColor}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {newProduct.colors.map((color, idx) => {
                  const colorInfo = colorOptions.find(c => c.name === color);
                  return (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm"
                      style={{
                        backgroundColor: colorInfo?.code || '#CCCCCC',
                        color: color === 'White' ? '#000' : '#fff'
                      }}
                    >
                      {color}
                      <button onClick={() => handleRemoveColor(color)} className="hover:opacity-70">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Features Section */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Features
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="Enter a feature"
                  className="flex-1 border rounded-lg p-2"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                />
                <button
                  onClick={handleAddFeature}
                  className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                >
                  Add
                </button>
              </div>
              <ul className="space-y-1">
                {newProduct.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center justify-between p-2 bg-gray-100 rounded">
                    <span>• {feature}</span>
                    <button onClick={() => handleRemoveFeature(feature)} className="text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Description
              </label>
              <ReactQuill
                theme="snow"
                value={newProduct.fullDescription || newProduct.description}
                onChange={(value) => setNewProduct({...newProduct, fullDescription: value, description: value})}
                modules={quillModules}
                formats={quillFormats}
                placeholder="Write a detailed product description..."
                className="h-64 mb-12"
              />
            </div>

            {/* Form Actions */}
            <div className="flex gap-2 pt-4 border-t">
              {editingProduct ? (
                <button onClick={handleUpdateProduct} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                  Update Product
                </button>
              ) : (
                <button onClick={handleAddProduct} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                  Save Product
                </button>
              )}
              <button 
                onClick={() => {
                  setShowAddForm(false);
                  setEditingProduct(null);
                  resetForm();
                }} 
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Image</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Product</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Stock</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  No products found. Click "Add New Product" to create one.
                </td>
              </tr>
            ) : (
              filteredProducts.map(product => (
                <tr key={product.id} className="border-t hover:bg-gray-50">
                 <td className="px-6 py-4">
                    {product.images && product.images[0] && (
                      <img 
                        src={getImageUrl(product.images[0])} 
                        alt={product.name} 
                        className="w-10 h-10 rounded object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%23cccccc" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3C/rect%3E%3C/svg%3E';
                        }}
                      />
                    )}
                  </td>
                  <td className="px-6 py-4 font-medium">{product.name}</td>
                  <td className="px-6 py-4">{product.category || '-'}</td>
                  <td className="px-6 py-4">${product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${product.stockQuantity > 10 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {product.stockQuantity} in stock
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEditProduct(product)} className="text-blue-600 hover:text-blue-800">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-800">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsTab;