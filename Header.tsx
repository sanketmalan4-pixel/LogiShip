
import React, { useState } from 'react';

interface HeaderProps {
  onCalcClick: () => void;
  onTrackClick: () => void;
  onLoginClick: () => void;
  onSignUpClick: () => void;
  onLogout: () => void;
  user: { name: string; email: string } | null;
}

const Header: React.FC<HeaderProps> = ({ 
  onCalcClick, 
  onTrackClick, 
  onLoginClick, 
  onSignUpClick,
  onLogout,
  user
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50" aria-label="Main Navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button 
              className="flex-shrink-0 flex items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded" 
              onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              aria-label="LogiShip Home"
            >
              <span className="text-2xl font-black text-indigo-600 tracking-tighter">LOGISHIP</span>
            </button>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8" role="menubar">
              <button 
                onClick={onTrackClick} 
                className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                role="menuitem"
              >
                Track Order
              </button>
              <button 
                onClick={onCalcClick} 
                className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                role="menuitem"
              >
                Calculator
              </button>
              <a href="#" className="text-gray-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500" role="menuitem">Pricing</a>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="text-right hidden lg:block">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Account</p>
                  <p className="text-sm font-bold text-gray-800">{user.name}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-bold transition-colors"
                >
                  Logout
                </button>
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-sm shadow-md">
                  {user.name.charAt(0)}
                </div>
              </div>
            ) : (
              <>
                <button 
                  onClick={onLoginClick}
                  className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
                >
                  Login
                </button>
                <button 
                  onClick={onSignUpClick}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-lg shadow-indigo-100"
                >
                  Sign Up Free
                </button>
              </>
            )}
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Open main menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="sm:hidden bg-white border-t border-gray-100" id="mobile-menu">
          <div className="pt-2 pb-3 space-y-1">
            <button 
              onClick={() => {onTrackClick(); setIsOpen(false);}} 
              className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50"
            >
              Track Order
            </button>
            <button 
              onClick={() => {onCalcClick(); setIsOpen(false);}} 
              className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50"
            >
              Calculator
            </button>
            {!user ? (
              <>
                <button 
                  onClick={() => {onLoginClick(); setIsOpen(false);}} 
                  className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-indigo-600 hover:bg-gray-50"
                >
                  Login
                </button>
                <button 
                  onClick={() => {onSignUpClick(); setIsOpen(false);}} 
                  className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-indigo-600 hover:bg-gray-50"
                >
                  Sign Up Free
                </button>
              </>
            ) : (
              <button 
                onClick={() => {onLogout(); setIsOpen(false);}} 
                className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-red-600 hover:bg-gray-50"
              >
                Logout ({user.name})
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
