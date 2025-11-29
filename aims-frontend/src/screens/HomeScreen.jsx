import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllMedia } from '../api/mediaApi';
import { useCart } from '../context/CartContext';

function HomeScreen() {
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Get addToCart from context

  // State management
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products on mount
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch products function
  const fetchProducts = async (title = '') => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllMedia(title || null);
      setProducts(data);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm);
  };

  // Handle image/title click - Navigate to product detail page
  const handleProductClick = (productId) => {
    navigate(`/media/${productId}`);
  };

  // Handle Add to Cart button - Add to cart without navigation
  const handleAddToCart = (product, e) => {
    e.stopPropagation(); // Prevent navigation when clicking inside card

    // Check stock
    if (product.quantity === 0) {
      alert('❌ This product is out of stock');
      return;
    }

    // Add to cart using context
    addToCart(product);

    // Show success message
    alert(`✅ Added "${product.title}" to cart!`);
  };

  // Format price to VND
  const formatPrice = (price) => {
    return price.toLocaleString('vi-VN') + ' ₫';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 text-center mb-6">
            An Internet Media Store
          </h1>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex justify-center">
            <div className="w-full max-w-md flex gap-2">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm sản phẩm theo tên..."
                className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition font-medium"
              >
                Tìm
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-center">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-20">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">Không tìm thấy sản phẩm</h3>
            <p className="mt-1 text-sm text-gray-500">
              Hãy thử tìm kiếm bằng các từ khóa khác nhau.
            </p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && products.length > 0 && (
          <>
            <div className="mb-4 text-gray-600">
              Tìm thấy <span className="font-semibold">{products.length}</span> sản phẩm
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Product Image - CLICKABLE */}
                  <div 
                    className="aspect-square bg-gray-100 overflow-hidden cursor-pointer"
                    onClick={() => handleProductClick(product.id)}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                      }}
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    {/* Category Badge */}
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mb-2">
                      {product.category}
                    </span>

                    {/* Title - CLICKABLE */}
                    <h3 
                      className="font-bold text-gray-900 mb-2 line-clamp-2 h-12 cursor-pointer hover:text-blue-600 transition"
                      onClick={() => handleProductClick(product.id)}
                    >
                      {product.title}
                    </h3>

                    {/* Price */}
                    <p className="text-xl font-bold text-blue-600 mb-2">
                      {formatPrice(product.price)}
                    </p>

                    {/* Stock */}
                    <div className="flex items-center text-sm text-gray-600 mb-3">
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
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                      <span>
                        {product.quantity > 0 ? (
                          <span className="text-green-600 font-medium">
                            Trong kho ({product.quantity})
                          </span>
                        ) : (
                          <span className="text-red-600 font-medium">Hết hàng</span>
                        )}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.quantity === 0}
                      className={`w-full py-2 rounded-md font-semibold transition ${
                        product.quantity > 0
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {product.quantity > 0 ? (
                        <span className="flex items-center justify-center">
                          <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                          </svg>
                          Thêm vào giỏ hàng
                        </span>
                      ) : (
                        'Out of Stock'
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default HomeScreen;
