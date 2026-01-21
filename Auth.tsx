
import React, { useState } from 'react';

interface AuthProps {
  onAuthSuccess: (user: { name: string; email: string }) => void;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, onClose, initialMode = 'login' }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess({ 
        name: isLogin ? 'User' : formData.name, 
        email: formData.email 
      });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/50 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        
        {/* Left Side - Visual */}
        <div className="hidden md:flex md:w-1/2 gradient-bg p-12 text-white flex-col justify-between">
          <div>
            <span className="text-2xl font-black tracking-tighter">LOGISHIP</span>
            <h2 className="text-4xl font-bold mt-8 leading-tight italic">
              {isLogin ? 'Welcome Back!' : 'Start Your Shipping Journey.'}
            </h2>
            <p className="mt-4 text-indigo-100 font-medium">
              Join 2.5 Lakh+ sellers growing their business with India's #1 logistics platform.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-xs font-black uppercase tracking-widest">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</div>
              <span>24,000+ Pin Codes</span>
            </div>
            <div className="flex items-center space-x-3 text-xs font-black uppercase tracking-widest">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</div>
              <span>25+ Courier Partners</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 relative">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="max-w-sm mx-auto">
            <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tighter">
              {isLogin ? 'Sign In' : 'Join LogiShip'}
            </h3>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-8">
              {isLogin ? 'Manage your shipments' : 'Get started for free today'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black transition-all"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
              )}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black transition-all"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Password</label>
                <input 
                  type="password" 
                  name="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none text-black font-black transition-all"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>

              {isLogin && (
                <div className="text-right">
                  <a href="#" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">Forgot Password?</a>
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 uppercase tracking-widest text-xs"
              >
                {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                {isLogin ? "New to LogiShip?" : "Already have an account?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-indigo-600 hover:underline"
                >
                  {isLogin ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
