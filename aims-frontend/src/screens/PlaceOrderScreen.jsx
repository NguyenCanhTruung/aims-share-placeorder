import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../api/orderApi';
import { useCart } from '../context/CartContext';

function PlaceOrderScreen() {
  const navigate = useNavigate();
  
  // Get cart from CartContext
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    getSubtotal, 
    clearCart 
  } = useCart();

  // Form data state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    province: 'Hà Nội',
    instruction: ''
  });

  const [loading, setLoading] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false); // ✅ NEW: Track order success

  // Redirect to home if cart is empty (but NOT if order just succeeded)
  useEffect(() => {
    // Only redirect if cart is empty AND we didn't just place an order successfully
    if (cartItems.length === 0 && !isOrderSuccess) {
      navigate('/');
    }
  }, [cartItems, navigate, isOrderSuccess]);

  // Vietnam provinces list
  const provinces = [
    'Hà Nội',
    'Hồ Chí Minh',
    'Đà Nẵng',
    'Hải Phòng',
    'Cần Thơ',
    'An Giang',
    'Bà Rịa - Vũng Tàu',
    'Bắc Giang',
    'Bắc Kạn',
    'Bạc Liêu',
    'Bắc Ninh',
    'Bến Tre',
    'Bình Định',
    'Bình Dương',
    'Bình Phước',
    'Bình Thuận',
    'Cà Mau',
    'Cao Bằng',
    'Đắk Lắk',
    'Đắk Nông',
    'Điện Biên',
    'Đồng Nai',
    'Đồng Tháp',
    'Gia Lai',
    'Hà Giang',
    'Hà Nam',
    'Hà Tĩnh',
    'Hải Dương',
    'Hậu Giang',
    'Hòa Bình',
    'Hưng Yên',
    'Khánh Hòa',
    'Kiên Giang',
    'Kon Tum',
    'Lai Châu',
    'Lâm Đồng',
    'Lạng Sơn',
    'Lào Cai',
    'Long An',
    'Nam Định',
    'Nghệ An',
    'Ninh Bình',
    'Ninh Thuận',
    'Phú Thọ',
    'Quảng Bình',
    'Quảng Nam',
    'Quảng Ngãi',
    'Quảng Ninh',
    'Quảng Trị',
    'Sóc Trăng',
    'Sơn La',
    'Tây Ninh',
    'Thái Bình',
    'Thái Nguyên',
    'Thanh Hóa',
    'Thừa Thiên Huế',
    'Tiền Giang',
    'Trà Vinh',
    'Tuyên Quang',
    'Vĩnh Long',
    'Vĩnh Phúc',
    'Yên Bái'
  ];

  // Calculate subtotal from CartContext
  const subtotal = getSubtotal();

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle quantity change using context
  const handleQuantityChange = (mediaId, change) => {
    updateQuantity(mediaId, change);
  };

  // Handle remove item using context
  const handleRemoveItem = (mediaId) => {
    removeFromCart(mediaId);
  };

  // Validate form
  const validateForm = () => {
    const { name, email, phone, address, province } = formData;

    if (!name.trim()) {
      alert('❌ Vui lòng nhập tên đầy đủ của bạn');
      return false;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('❌ Vui lòng nhập địa chỉ email hợp lệ');
      return false;
    }

    if (!phone.trim() || !/^\d{10,11}$/.test(phone)) {
      alert('❌ Vui lòng nhập số điện thoại hợp lệ (10-11 chữ số)');
      return false;
    }

    if (!address.trim()) {
      alert('❌ Vui lòng nhập địa chỉ giao hàng của bạn');
      return false;
    }

    if (!province) {
      alert('❌ Vui lòng chọn một tỉnh/thành phố');
      return false;
    }

    if (cartItems.length === 0) {
      alert('❌ Giỏ hàng của bạn đang trống');
      return false;
    }

    return true;
  };

  // Handle form submission
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const orderPayload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      province: formData.province,
      instruction: formData.instruction || undefined,
      items: cartItems.map(item => ({
        mediaId: item.mediaId,
        quantity: item.quantity
      }))
    };

    try {
      setLoading(true);

      // 1. Call API to create order
      const response = await createOrder(orderPayload);
      // response is assumed to be { orderId, totalAmount, message }

      // 2. ✅ Set order success flag BEFORE clearing cart (prevents race condition)
      setIsOrderSuccess(true);

      // 3. Clear Global Cart
      clearCart();

      // 4. Navigate to Payment Screen with Order Info
      navigate('/payment', {
        state: {
          orderInfo: {
            orderId: response.orderId,
            totalAmount: response.totalAmount,
            message: response.message
          }
        }
      });

    } catch (error) {
      alert(`❌ Đặt hàng thất bại!\n\n${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Empty cart UI (should not show due to redirect, but keep as fallback)
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <svg
            className="mx-auto h-16 w-16 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">Giỏ hàng của bạn đang trống</h2>
          <p className="mt-2 text-gray-600">Thêm một số sản phẩm để bắt đầu!</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Tìm kiếm sản phẩm
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="mt-2 text-sm text-gray-600">
            Hoàn tất đơn hàng của bạn bằng cách cung cấp thông tin giao hàng
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* LEFT COLUMN: Shipping Information (2/3) */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Thông tin vận chuyển
                </h2>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Họ và Tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nguyen Van A"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@email.com"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="0912345678"
                      pattern="[0-9]{10,11}"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      required
                    />
                    <p className="mt-1 text-xs text-gray-500">10-11 digits only</p>
                  </div>

                  {/* Province */}
                  <div>
                    <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-1">
                      Tỉnh/Thành phố *
                    </label>
                    <select
                      id="province"
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                      required
                    >
                      <option value="">-- Select Province --</option>
                      {provinces.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Address */}
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                      Địa chỉ giao hàng *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Ngõ 322 Lê Trọng Tấn, Phương Liệt, Hà Nội"
                      rows="3"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                      required
                    />
                  </div>

                  {/* Delivery Instructions */}
                  <div>
                    <label htmlFor="instruction" className="block text-sm font-medium text-gray-700 mb-1">
                      Hướng dẫn giao hàng (Không bắt buộc)
                    </label>
                    <textarea
                      id="instruction"
                      name="instruction"
                      value={formData.instruction}
                      onChange={handleInputChange}
                      placeholder="Vui lòng gọi điện trước khi giao hàng, để ở cửa, v.v."
                      rows="2"
                      className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary (1/3) */}
            <div className="md:col-span-1">
              <div className="bg-gray-50 rounded-lg shadow-md p-6 sticky top-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Tóm tắt đơn hàng
                </h2>

                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.mediaId} className="flex items-start space-x-3 pb-4 border-b border-gray-200">
                      {/* Product Image */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/64x64?text=No+Image';
                        }}
                      />
                      
                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {item.category}
                        </p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(item.mediaId, -1)}
                              className="w-6 h-6 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-gray-600"
                            >
                              -
                            </button>
                            <span className="text-sm font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(item.mediaId, 1)}
                              className="w-6 h-6 rounded border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-gray-600"
                            >
                              +
                            </button>
                          </div>
                          
                          <span className="text-sm font-medium text-gray-900">
                            {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                          </span>
                        </div>
                        
                        {/* Remove Button */}
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.mediaId)}
                          className="text-xs text-red-600 hover:text-red-800 mt-2"
                        >
                          Loại bỏ
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <span>Tổng tạm thời:</span>
                    <span>{subtotal.toLocaleString('vi-VN')} ₫</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Phí vận chuyển và VAT sẽ được tính khi xác nhận
                  </p>
                </div>

                {/* Place Order Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 px-4 rounded-md font-semibold text-white transition duration-200 ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    'Đặt hàng'
                  )}
                </button>

                {/* Security Note */}
                <div className="mt-4 flex items-start space-x-2">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0110 1.944 11.954 11.954 0 0117.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-xs text-gray-600">
                    Thông tin cá nhân của bạn được bảo mật và chỉ được sử dụng để xử lý đơn hàng
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlaceOrderScreen;
