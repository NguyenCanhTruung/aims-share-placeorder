import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function PaymentMethodScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get order info from navigation state
  const orderInfo = location.state?.orderInfo;
  
  // State
  const [method, setMethod] = useState('VIETQR'); // Default method
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Bank configuration (VietQR)
  const BANK_CONFIG = {
    BANK_ID: 'MB',
    ACCOUNT_NO: '0862317600',
    ACCOUNT_NAME: 'NGUYEN CANH TRUNG',
    TEMPLATE: 'compact'
  };

  // Redirect to home if no order info
  useEffect(() => {
    if (!orderInfo) {
      navigate('/');
    }
  }, [orderInfo, navigate]);

  // Generate QR Code URL
  const getQRCodeUrl = () => {
    const { BANK_ID, ACCOUNT_NO, TEMPLATE, ACCOUNT_NAME } = BANK_CONFIG;
    const amount = orderInfo?.totalAmount || 0;
    const orderId = orderInfo?.orderId || '';
    
    return `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-${TEMPLATE}.png?amount=${amount}&addInfo=Order${orderId}&accountName=${encodeURIComponent(ACCOUNT_NAME)}`;
  };

  // Handle payment completion (simulate)
  const handleCompletePayment = async () => {
    if (!orderInfo?.orderId) {
      setError('Order ID not found');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Call backend to mark order as PAID
      const response = await axios.post(
        `http://localhost:8080/api/v1/payment/complete/${orderInfo.orderId}`
      );

      if (response.data.success) {
        // Navigate to success screen
        navigate('/order-success', {
          state: {
            orderId: orderInfo.orderId,
            totalAmount: orderInfo.totalAmount,
            method: method
          }
        });
      } else {
        setError('Payment confirmation failed');
      }
    } catch (err) {
      setError(err.response?.data || 'Failed to confirm payment');
      console.error('Payment error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle PayPal simulation
  const handlePayPalPayment = async () => {
    setLoading(true);
    setError('');

    // Simulate PayPal connection (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Complete payment
    await handleCompletePayment();
  };

  // Format price
  const formatPrice = (price) => {
    return price?.toLocaleString('vi-VN') + ' ₫';
  };

  if (!orderInfo) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Message */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng đã được tạo thành công!</h1>
          <p className="mt-2 text-gray-600">
            Order ID: <span className="font-semibold">#{orderInfo.orderId}</span>
          </p>
          <p className="text-xl font-bold text-blue-600 mt-2">
            Tổng số tiền: {formatPrice(orderInfo.totalAmount)}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {/* Payment Method Tabs */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Tab Buttons */}
          <div className="flex border-b">
            <button
              onClick={() => setMethod('VIETQR')}
              className={`flex-1 py-4 px-6 font-semibold text-sm transition ${
                method === 'VIETQR'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              💳 VietQR Banking
            </button>
            <button
              onClick={() => setMethod('PAYPAL')}
              className={`flex-1 py-4 px-6 font-semibold text-sm transition ${
                method === 'PAYPAL'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              💰 PayPal / Card
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            
            {/* VietQR Method */}
            {method === 'VIETQR' && (
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Quét mã QR để thanh toán
                </h2>
                <p className="text-gray-600 mb-6">
                  Mở ứng dụng ngân hàng của bạn và quét mã QR này để hoàn tất thanh toán
                </p>

                {/* QR Code Image */}
                <div className="flex justify-center mb-6">
                  <div className="bg-white p-4 rounded-lg shadow-lg inline-block">
                    <img
                      src={getQRCodeUrl()}
                      alt="VietQR Payment QR Code"
                      className="w-64 h-64 object-contain"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/256x256?text=QR+Code';
                      }}
                    />
                  </div>
                </div>

                {/* Bank Info */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                  <h3 className="font-semibold text-gray-900 mb-2">Chi tiết ngân hàng:</h3>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p>🏦 Bank: <span className="font-semibold">MB Bank</span></p>
                    <p>👤 Account: <span className="font-semibold">{BANK_CONFIG.ACCOUNT_NO}</span></p>
                    <p>📝 Tên: <span className="font-semibold">{BANK_CONFIG.ACCOUNT_NAME}</span></p>
                    <p>💵 Số tiền: <span className="font-semibold text-red-600">{formatPrice(orderInfo.totalAmount)}</span></p>
                    <p>📋 Nội dung: <span className="font-semibold">Thanh toán cho đơn #{orderInfo.orderId}</span></p>
                  </div>
                </div>

                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                  <h3 className="font-semibold text-blue-900 mb-2">📌 Hướng dẫn thanh toán:</h3>
                  <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
                    <li>Mở ứng dụng ngân hàng di động của bạn</li>
                    <li>Chọn "Quét mã QR"</li>
                    <li>Quét mã QR ở trên</li>
                    <li>Xác minh số lượng và nội dung</li>
                    <li>Hoàn tất giao dịch</li>
                    <li>Nhấp vào nút "Tôi đã thanh toán" bên dưới</li>
                  </ol>
                </div>

                {/* Confirm Payment Button */}
                <button
                  onClick={handleCompletePayment}
                  disabled={loading}
                  className={`w-full max-w-md py-4 rounded-lg font-semibold text-white text-lg transition ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    '✅ Tôi đã thanh toán'
                  )}
                </button>

                
              </div>
            )}

            {/* PayPal Method */}
            {method === 'PAYPAL' && (
              <div className="text-center">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-4">
                    <svg
                      className="w-12 h-12 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.067 8.478c.492.88.556 2.014.3 3.327-.74 3.806-3.276 5.12-6.514 5.12h-.5a.805.805 0 00-.794.68l-.04.22-.63 3.993-.032.17a.804.804 0 01-.794.679H7.72a.483.483 0 01-.477-.558L7.418 21h1.518l.95-6.02h1.385c4.678 0 7.75-2.203 8.796-6.502z" />
                      <path d="M2.197 21.989a.825.825 0 01-.814-.966L3.52 5.598A1.305 1.305 0 014.811 4.5h8.5a6.264 6.264 0 014.114 1.429c.863.764 1.44 1.859 1.625 3.089.088.585.089 1.173.003 1.762L18.5 12l.5.013c1.189.022 2.17.478 2.845 1.319.573.713.86 1.66.81 2.667-.147 2.956-2.36 5.001-5.488 5.001h-2.63l-.74 4.691a1.305 1.305 0 01-1.29 1.108H2.197z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Pay with PayPal or Credit Card
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Thanh toán an toàn với chế độ bảo vệ người mua
                  </p>
                </div>

                {/* Payment Summary */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6 max-w-md mx-auto">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700">Order ID:</span>
                    <span className="font-semibold">#{orderInfo.orderId}</span>
                  </div>
                  <div className="flex justify-between border-t pt-2">
                    <span className="text-gray-700 font-semibold">Tổng thanh toán:</span>
                    <span className="font-bold text-red-600">{formatPrice(orderInfo.totalAmount)}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="bg-blue-50 rounded-lg p-4 mb-6 max-w-md mx-auto text-left">
                  <h3 className="font-semibold text-blue-900 mb-2">✨ Những lợi ích:</h3>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>✓ Chấp nhận thẻ tín dụng quốc tế</li>
                    <li>✓ Đảm bảo bảo vệ người mua</li>
                    <li>✓ Giao dịch được mã hóa an toàn</li>
                    <li>✓ Xác nhận thanh toán ngay lập tức</li>
                  </ul>
                </div>

                {/* PayPal Payment Button */}
                <button
                  onClick={handlePayPalPayment}
                  disabled={loading}
                  className={`w-full max-w-md py-4 rounded-lg font-semibold text-white text-lg transition ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Connecting to PayPal...
                    </span>
                  ) : (
                    '💰 Thanh toán với PayPal'
                  )}
                </button>

                
              </div>
            )}
          </div>
        </div>

        {/* Return to Home Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethodScreen;
