import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function PaymentMethodScreen() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get order info from navigation state
  const orderInfo = location.state?.orderInfo;

  // Redirect to home if no order info (direct access)
  useEffect(() => {
    if (!orderInfo) {
      navigate('/');
    }
  }, [orderInfo, navigate]);

  // Handle payment method selection
  const handlePaymentMethod = (method) => {
    alert(`🔄 Redirecting to ${method} Gateway...\n\n(Feature coming soon by Payment Team)`);
    // TODO: Payment team will implement actual payment gateway integration here
  };

  const handleReturnHome = () => {
    navigate('/');
  };

  // If no order info, show loading (will redirect)
  if (!orderInfo) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Indicator */}
        <div className="text-center mb-8">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <svg
              className="h-10 w-10 text-green-600"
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Đơn hàng đã được tạo thành công!
          </h1>
          <p className="text-gray-600">
            Đơn hàng của bạn đã được đặt. Vui lòng chọn phương thức thanh toán để hoàn tất giao dịch mua.
          </p>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tóm tắt đơn hàng</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Order ID:</span>
              <span className="text-lg font-bold text-blue-600">#{orderInfo.orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tổng số tiền:</span>
              <span className="text-2xl font-bold text-gray-900">
                {orderInfo.totalAmount.toLocaleString('vi-VN')} ₫
              </span>
            </div>
          </div>
        </div>

        {/* Payment Method Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Select Payment Method
          </h2>

          {/* Payment Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* VietQR Payment Card */}
            <button
              onClick={() => handlePaymentMethod('VietQR')}
              className="group relative p-8 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all duration-200 bg-white"
            >
              <div className="text-center">
                {/* QR Code Icon */}
                <div className="mx-auto w-20 h-20 mb-4 flex items-center justify-center bg-blue-50 rounded-full group-hover:bg-blue-100 transition">
                  <svg
                    className="w-12 h-12 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">VietQR</h3>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">
                  Pay via QR Code using your banking app
                </p>

                {/* Features */}
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Instant transfer
                  </div>
                  <div className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Secure payment
                  </div>
                </div>

                {/* Badge */}
                <div className="mt-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
                    Recommended
                  </span>
                </div>
              </div>
            </button>

            {/* PayPal Payment Card */}
            <button
              onClick={() => handlePaymentMethod('PayPal')}
              className="group relative p-8 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all duration-200 bg-white"
            >
              <div className="text-center">
                {/* Credit Card Icon */}
                <div className="mx-auto w-20 h-20 mb-4 flex items-center justify-center bg-indigo-50 rounded-full group-hover:bg-indigo-100 transition">
                  <svg
                    className="w-12 h-12 text-indigo-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">PayPal</h3>
                
                {/* Description */}
                <p className="text-sm text-gray-600 mb-4">
                  Pay with credit card via PayPal Sandbox
                </p>

                {/* Features */}
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    International cards
                  </div>
                  <div className="flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Buyer protection
                  </div>
                </div>

                {/* Badge */}
                <div className="mt-4">
                  <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-semibold">
                    Global
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Note for Payment Team */}
          <div className="mt-8 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <span className="font-semibold">Note:</span> Payment gateway integration to be implemented by Payment Team.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleReturnHome}
            className="flex-1 bg-white border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-md hover:bg-gray-50 transition font-semibold"
          >
            ← Return to Home
          </button>
        </div>

        {/* Developer Info */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">👨‍💻 For Payment Team:</span>
            <br />
            Order data available in de className="bg-blue-100 px-2 py-0.5 rounded"<code>location.state.orderInfo</code>
            <br />
            Contains: <code>orderId: {orderInfo.orderId}</code>, <code>totalAmount: {orderInfo.totalAmount}</code>
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethodScreen;
