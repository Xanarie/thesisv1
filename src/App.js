import React, { useState, useEffect } from 'react';
import { Mail, Lock, LogIn, CheckCircle, XCircle, X } from 'lucide-react'; 

const Toast = ({ message, type, onClose }) => {
  if (!message) return null;

  let colorClass, Icon, borderColor;
  if (type === 'success') {
    colorClass = 'bg-green-500';
    borderColor = 'border-green-700';
    Icon = CheckCircle;
  } else { // error type
    colorClass = 'bg-red-500';
    borderColor = 'border-red-700';
    Icon = XCircle;
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 p-4 border-l-4 ${borderColor} rounded-lg shadow-2xl text-white transform transition-all duration-500 ease-out 
                  ${colorClass} flex items-center max-w-xs sm:max-w-md animate-slideIn`}
      style={{ animationName: 'slideIn', animationDuration: '0.3s' }}
      role="alert"
    >
      <Icon className="h-6 w-6 flex-shrink-0 mr-3" />
      <span className="text-sm font-medium flex-grow">{message}</span>
      <button 
        onClick={onClose} 
        className="ml-4 text-white opacity-70 hover:opacity-100 p-1 rounded-full transition duration-150"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Tailwind animation keyframes (must be inline in style block for single file) */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

const FoundationLoginCard = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [toast, setToast] = useState({ message: '', type: 'success', timerId: null });
  const PrimaryColor = '#274C77';

  const showToast = (message, type = 'success', duration = 4000) => {
    if (toast.timerId) {
      clearTimeout(toast.timerId);
    }

    const newTimerId = setTimeout(() => {
      setToast({ message: '', type: 'success', timerId: null });
    }, duration);

    setToast({ message, type, timerId: newTimerId });
  };
  
 
  useEffect(() => {
    return () => {
      if (toast.timerId) {
        clearTimeout(toast.timerId);
      }
    };
  }, [toast.timerId]); 

  // Simple mock login handler
  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('', 'success', 0); 
    setLoading(true);

    if (!email || !password) {
      showToast('Please enter both email and password.', 'error');
      setLoading(false);
      return;
    }

    // Simulate an API call
    setTimeout(() => {
      setLoading(false);
      
      // Mock successful login credentials
      if (email === 'user@foundation.com' && password === 'password123') {
        showToast('Login successful! Redirecting...', 'success');
        console.log('Login successful!');
      } else {
        showToast('Invalid credentials. ', 'error');
      }
    }, 1500);
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-sm md:max-w-md">
        
        {/* Login Card */}
        <div className="bg-white p-6 sm:p-10 rounded-xl shadow-2xl border border-gray-100 transition duration-300 hover:shadow-3xl">
          
          <div className="text-center mb-8">
            <h1 className="mt-4 text-3xl font-bold text-gray-900">
              Welcome
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none`} />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-${PrimaryColor}-500 focus:border-${PrimaryColor}-500 transition duration-150"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <a 
                  href="#" 
                  onClick={(e) => {e.preventDefault(); console.log('Forgot password clicked');}}
                  className={`text-xs font-medium text-${PrimaryColor}-600 hover:text-${PrimaryColor}-500 transition duration-150`}
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none`} />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-${PrimaryColor}-500 focus:border-${PrimaryColor}-500 transition duration-150"
                />
              </div>
            </div>
            
            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-black bg-${PrimaryColor}-100 hover:bg-${PrimaryColor}-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${PrimaryColor}-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? (
                  <svg className={`animate-spin -ml-1 mr-3 h-5 w-5 text-white`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <>
                    <LogIn className="h-5 w-5 mr-2" />
                    Sign In
                  </>
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account? 
              <a 
                href="#" 
                onClick={(e) => {e.preventDefault(); console.log('Sign up clicked');}}
                className={`font-medium text-${PrimaryColor}-600 hover:text-${PrimaryColor}-500 ml-1 transition duration-150`}
              >
                Create Account
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Render the Toast component */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={() => showToast('', 'success', 0)} 
      />
    </div>
  );
};

const App = () => {
  return (
    <FoundationLoginCard />
  );
};

export default App;