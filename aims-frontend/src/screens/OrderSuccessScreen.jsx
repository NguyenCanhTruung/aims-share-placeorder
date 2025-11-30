import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function OrderSuccessScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get order info from navigation state
  const { orderId, totalAmount, method } = location.state || {};

  // Redirect to home if no order info
  useEffect(() => {
    if (!orderId) {
      navigate('/', { replace: true });
    }
  }, [orderId, navigate]);

  // Handle continue shopping
  const handleContinueShopping = () => {
    navigate('/', { replace: true });
  };

  // Format price
  const formatPrice = (price) => {
    return price?.toLocaleString('vi-VN') + ' ₫';
  };

  if (!orderId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          
          {/* Success Icon */}
          <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Thanh toán thành công!
          </h1>
          <p className="text-gray-600 mb-6">
            Đơn hàng của bạn đã được xác nhận
          </p>

          {/* Order Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-semibold text-gray-900">#{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phương thức thanh toán:</span>
                <span className="font-semibold text-gray-900">
                  {method === 'VIETQR' ? 'VietQR' : 'PayPal'}
                </span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="text-gray-700 font-semibold">Tổng đơn hàng:</span>
                <span className="font-bold text-green-600 text-lg">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* Info Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800">
              📧 Một email xác nhận đã được gửi đến địa chỉ email đã đăng ký của bạn
            </p>
          </div>

          {/* Continue Shopping Button */}
          <button
            onClick={handleContinueShopping}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Tiếp tục mua sắm
          </button>

          {/* Footer */}
          <p className="mt-6 text-sm text-gray-500">
            Cám ơn bạn đã mua đồ trên AIMS !
          </p>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessScreen;
