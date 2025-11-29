import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { createMedia, updateMedia } from '../../api/adminApi';
import { getMediaById } from '../../api/mediaApi';

function ProductFormScreen() {
  const navigate = useNavigate();
  const { id } = useParams(); // If id exists, it's edit mode
  const { isAdmin } = useAuth();

  const isEditMode = !!id;

  // Form state
  const [formData, setFormData] = useState({
    // Common fields
    type: 'BOOK',
    title: '',
    category: '',
    price: '',
    quantity: '',
    weight: '',
    imageUrl: '',
    
    // Book fields
    author: '',
    publisher: '',
    numOfPages: '',
    language: '',
    
    // CD fields
    artist: '',
    recordLabel: '',
    musicType: '',
    
    // DVD fields
    director: '',
    runtime: '',
    studio: ''
  });

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if not admin
  useEffect(() => {
    if (!isAdmin()) {
      navigate('/login');
    }
  }, [isAdmin, navigate]);

  // Fetch product data in edit mode
  useEffect(() => {
    if (isEditMode) {
      fetchProductData();
    }
  }, [id]);

  const fetchProductData = async () => {
    try {
      setFetchLoading(true);
      const data = await getMediaById(id);
      
      // Determine type
      let productType = 'BOOK';
      if (data.artist) productType = 'CD';
      else if (data.director) productType = 'DVD';
      
      // Fill form with existing data
      setFormData({
        type: productType,
        title: data.title || '',
        category: data.category || '',
        price: data.price || '',
        quantity: data.quantity || '',
        weight: data.weight || '',
        imageUrl: data.imageUrl || '',
        
        // Book fields
        author: data.author || '',
        publisher: data.publisher || '',
        numOfPages: data.numOfPages || '',
        language: data.language || '',
        
        // CD fields
        artist: data.artist || '',
        recordLabel: data.recordLabel || '',
        musicType: data.musicType || '',
        
        // DVD fields
        director: data.director || '',
        runtime: data.runtime || '',
        studio: data.studio || ''
      });
    } catch (err) {
      setError('Failed to load product data');
      console.error(err);
    } finally {
      setFetchLoading(false);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Validate form
  const validateForm = () => {
    const { type, title, category, price, quantity, weight } = formData;

    if (!title.trim()) {
      setError('Title is required');
      return false;
    }
    if (!category.trim()) {
      setError('Category is required');
      return false;
    }
    if (!price || price <= 0) {
      setError('Price must be greater than 0');
      return false;
    }
    if (!quantity || quantity < 0) {
      setError('Quantity must be non-negative');
      return false;
    }
    if (!weight || weight <= 0) {
      setError('Weight must be greater than 0');
      return false;
    }

    // Type-specific validation
    if (type === 'BOOK') {
      if (!formData.author.trim()) {
        setError('Author is required for books');
        return false;
      }
    } else if (type === 'CD') {
      if (!formData.artist.trim()) {
        setError('Artist is required for CDs');
        return false;
      }
    } else if (type === 'DVD') {
      if (!formData.director.trim()) {
        setError('Director is required for DVDs');
        return false;
      }
    }

    return true;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    // Construct DTO based on type
    const dto = {
      type: formData.type,
      title: formData.title,
      category: formData.category,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity),
      weight: parseFloat(formData.weight),
      imageUrl: formData.imageUrl || undefined
    };

    // Add type-specific fields
    if (formData.type === 'BOOK') {
      dto.author = formData.author;
      dto.publisher = formData.publisher || undefined;
      dto.numOfPages = formData.numOfPages ? parseInt(formData.numOfPages) : undefined;
      dto.language = formData.language || undefined;
    } else if (formData.type === 'CD') {
      dto.artist = formData.artist;
      dto.recordLabel = formData.recordLabel || undefined;
      dto.musicType = formData.musicType || undefined;
    } else if (formData.type === 'DVD') {
      dto.director = formData.director;
      dto.runtime = formData.runtime ? parseInt(formData.runtime) : undefined;
      dto.studio = formData.studio || undefined;
    }

    try {
      setLoading(true);

      if (isEditMode) {
        // Update existing product
        await updateMedia(id, dto);
        alert('Product updated successfully!');
      } else {
        // Create new product
        await createMedia(dto);
        alert('Product created successfully!');
      }

      // Navigate back to admin dashboard
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data || err.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate('/admin');
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleCancel}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm mb-4"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </h1>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
          
          {/* Product Type Selection (disabled in edit mode) */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loại sản phẩm *
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={isEditMode}
              className={`w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                isEditMode ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
              }`}
              required
            >
              <option value="BOOK">Book</option>
              <option value="CD">CD</option>
              <option value="DVD">DVD</option>
            </select>
            {isEditMode && (
              <p className="mt-1 text-xs text-gray-500">Không thể thay đổi loại sản phẩm</p>
            )}
          </div>

          {/* Common Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tiêu đề *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter product title"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Thể loại *
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Technology, Music, Movies"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Giá (VND) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="1000"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số lượng trong kho *
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="0"
                min="0"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Khối lượng (kg) *
              </label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="0.0"
                min="0"
                step="0.1"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Image URL */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL Ảnh
              </label>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Type-Specific Fields */}
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {formData.type === 'BOOK' ? 'Chi tiết Book' : 
             formData.type === 'CD' ? 'Chi tiết CD' : 'Chi tiết DVD'}
          </h3>

          {/* BOOK FIELDS */}
          {formData.type === 'BOOK' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tác giả *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="Enter author name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nhà xuất bản
                </label>
                <input
                  type="text"
                  name="publisher"
                  value={formData.publisher}
                  onChange={handleChange}
                  placeholder="Enter publisher name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số lượng trang
                </label>
                <input
                  type="number"
                  name="numOfPages"
                  value={formData.numOfPages}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ngôn ngữ
                </label>
                <input
                  type="text"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  placeholder="e.g., English, Vietnamese"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* CD FIELDS */}
          {formData.type === 'CD' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nghệ sĩ *
                </label>
                <input
                  type="text"
                  name="artist"
                  value={formData.artist}
                  onChange={handleChange}
                  placeholder="Enter artist name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hãng thu âm
                </label>
                <input
                  type="text"
                  name="recordLabel"
                  value={formData.recordLabel}
                  onChange={handleChange}
                  placeholder="Enter record label"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Loại nhạc / Thể loại
                </label>
                <input
                  type="text"
                  name="musicType"
                  value={formData.musicType}
                  onChange={handleChange}
                  placeholder="e.g., Pop, Rock, Jazz"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* DVD FIELDS */}
          {formData.type === 'DVD' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Đạo diễn *
                </label>
                <input
                  type="text"
                  name="director"
                  value={formData.director}
                  onChange={handleChange}
                  placeholder="Enter director name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Thời lượng (phút)
                </label>
                <input
                  type="number"
                  name="runtime"
                  value={formData.runtime}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Studio
                </label>
                <input
                  type="text"
                  name="studio"
                  value={formData.studio}
                  onChange={handleChange}
                  placeholder="Enter studio name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 py-3 px-6 rounded-md font-semibold text-white transition ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {loading ? 'Đang lưu...' : isEditMode ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-3 px-6 rounded-md font-semibold text-gray-700 bg-white border-2 border-gray-300 hover:bg-gray-50 transition"
            >
              Đóng
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductFormScreen;
