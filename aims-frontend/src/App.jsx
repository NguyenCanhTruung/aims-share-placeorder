import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import PlaceOrderScreen from './screens/PlaceOrderScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import PaymentMethodScreen from './screens/PaymentMethodScreen';
import OrderSuccessScreen from './screens/OrderSuccessScreen'; // NEW
import LoginScreen from './screens/LoginScreen';
import AdminDashboardScreen from './screens/admin/AdminDashboardScreen';
import ProductFormScreen from './screens/admin/ProductFormScreen';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-gray-50">
            <NavBar />
            <main>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomeScreen />} />
                <Route path="/media/:id" element={<ProductDetailScreen />} />
                <Route path="/cart" element={<CartScreen />} />
                <Route path="/checkout" element={<PlaceOrderScreen />} />
                <Route path="/payment" element={<PaymentMethodScreen />} />
                <Route path="/order-success" element={<OrderSuccessScreen />} /> {/* NEW */}
                
                {/* Auth Routes */}
                <Route path="/login" element={<LoginScreen />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminDashboardScreen />} />
                <Route path="/admin/create" element={<ProductFormScreen />} />
                <Route path="/admin/edit/:id" element={<ProductFormScreen />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

// NavBar component (same as before)
function NavBar() {
  const location = useLocation();
  const { getTotalQuantity } = useCart();
  
  const totalItems = getTotalQuantity();

  // Hide navbar on certain pages
  if (
    location.pathname === '/login' || 
    location.pathname.startsWith('/admin') ||
    location.pathname === '/payment' ||
    location.pathname === '/order-success'
  ) {
    return null;
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
              AIMS System
            </Link>
          </div>
          <div className="flex space-x-8">
            <Link
              to="/"
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium ${
                location.pathname === '/'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/cart"
              className={`inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium relative ${
                location.pathname === '/cart'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <svg
                className="w-5 h-5 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              Cart
              {totalItems > 0 && (
                <span className="ml-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center px-4 py-2 border-b-2 text-sm font-medium border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            >
              <svg
                className="w-5 h-5 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default App;
