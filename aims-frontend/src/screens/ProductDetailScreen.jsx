import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMediaById } from '../api/mediaApi';
import { useCart } from '../context/CartContext';

function ProductDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // Get addToCart from context

  // State
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Fetch product details on mount
  useEffect(() => {
    fetchProductDetail();
  }, [id]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMediaById(id);
      setProduct(data);
    } catch (err) {
      setError('Không tải được thông tin chi tiết sản phẩm. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle quantity change
  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.quantity || 1)) {
      setQuantity(newQuantity);
    }
  };

  // Handle Add to Cart - Using Context
  const handleAddToCart = () => {
    if (!product || product.quantity === 0) {
      alert('❌ Sản phẩm này đã hết hàng và không thể thêm vào giỏ hàng.');
      return;
    }

    // Add to cart using context (add specified quantity)
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    // Show success message
    alert(`✅ Đã thêm ${quantity} × "${product.title}" vào giỏ hàng!`);

    // Navigate to checkout
    navigate('/checkout');
  };

  // Format price
  const formatPrice = (price) => {
    return price?.toLocaleString('vi-VN') + ' ₫';
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">Product Not Found</h2>
          <p className="mt-2 text-gray-600">{error || 'The product you are looking for does not exist.'}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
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
            Trở về trang chủ
          </button>
        </div>

        {/* Product Detail */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            
            {/* LEFT: Product Image */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-auto object-contain max-h-96"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                }}
              />
            </div>

            {/* RIGHT: Product Information */}
            <div className="flex flex-col">
              {/* Category Badge */}
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-4 self-start">
                {product.category}
              </span>

              {/* Title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-red-600">
                  {formatPrice(product.price)}
                </span>
              </div>

              {/* Product Details */}
              <div className="space-y-3 mb-6">
                {/* Stock Status */}
                <div className="flex items-center">
                  <span className="text-gray-600 font-medium w-32">Khả dụng:</span>
                  <span className={`font-semibold ${product.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.quantity > 0 ? (
                      <>Trong kho ({product.quantity} sản phẩm)</>
                    ) : (
                      'Out of Stock'
                    )}
                  </span>
                </div>

                {/* Weight */}
                {product.weight && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Khối lượng:</span>
                    <span className="text-gray-900">{product.weight} kg</span>
                  </div>
                )}

                {/* Book-specific fields */}
                {product.author && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Tác giả:</span>
                    <span className="text-gray-900">{product.author}</span>
                  </div>
                )}
                {product.publisher && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Nhà xuất bản:</span>
                    <span className="text-gray-900">{product.publisher}</span>
                  </div>
                )}
                {product.numOfPages && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Số trang:</span>
                    <span className="text-gray-900">{product.numOfPages}</span>
                  </div>
                )}
                {product.language && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Ngôn ngữ:</span>
                    <span className="text-gray-900">{product.language}</span>
                  </div>
                )}

                {/* CD-specific fields */}
                {product.artist && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Nghệ sĩ:</span>
                    <span className="text-gray-900">{product.artist}</span>
                  </div>
                )}
                {product.recordLabel && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Hãng thu âm:</span>
                    <span className="text-gray-900">{product.recordLabel}</span>
                  </div>
                )}
                {product.musicType && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Thể loại:</span>
                    <span className="text-gray-900">{product.musicType}</span>
                  </div>
                )}

                {/* DVD-specific fields */}
                {product.director && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Đạo diễn:</span>
                    <span className="text-gray-900">{product.director}</span>
                  </div>
                )}
                {product.runtime && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Thời lượng:</span>
                    <span className="text-gray-900">{product.runtime} phút</span>
                  </div>
                )}
                {product.studio && (
                  <div className="flex items-center">
                    <span className="text-gray-600 font-medium w-32">Studio:</span>
                    <span className="text-gray-900">{product.studio}</span>
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              {product.quantity > 0 && (
                <div className="mb-6">
                  <label className="block text-gray-700 font-medium mb-2">Số lượng:</label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="w-10 h-10 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-12 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.quantity}
                      className="w-10 h-10 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.quantity === 0}
                  className={`flex-1 py-3 px-6 rounded-md font-semibold text-white transition flex items-center justify-center ${
                    product.quantity > 0
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <svg
                    className="w-5 h-5 mr-2"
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
                  {product.quantity > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng'}
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="flex-1 py-3 px-6 rounded-md font-semibold text-blue-600 bg-white border-2 border-blue-600 hover:bg-blue-50 transition"
                >
                  Trở về trang chủ
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-8 p-4 bg-gray-50 rounded-md">
                <h3 className="font-semibold text-gray-900 mb-2">Thông tin vận chuyển</h3>
                <p className="text-sm text-gray-600">
                  • Miễn phí vận chuyển cho đơn hàng trên 100.000 VND<br />
                  • Giao hàng trong vòng 3-5 ngày<br />
                  • Chính sách đổi trả trong vòng 7 ngày kể từ ngày nhận hàng
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailScreen;
