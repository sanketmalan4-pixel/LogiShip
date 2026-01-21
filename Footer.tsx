
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <span className="text-2xl font-black text-indigo-400 tracking-tighter">LOGISHIP</span>
            <p className="mt-4 text-gray-400 text-sm">
              Making eCommerce shipping easy and affordable for millions of businesses across India.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">Platform</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Domestic Shipping</a></li>
              <li><a href="#" className="hover:text-white">International Shipping</a></li>
              <li><a href="#" className="hover:text-white">LogiShip Fulfillment</a></li>
              <li><a href="#" className="hover:text-white">B2B Shipping</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">Company</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">Support</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Help Center</a></li>
              <li><a href="#" className="hover:text-white">API Docs</a></li>
              <li><a href="#" className="hover:text-white">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white">Service Status</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-300">Newsletter</h3>
            <div className="mt-4 flex">
              <input type="email" placeholder="Email" className="bg-white border-none rounded-l-lg px-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-indigo-500 text-black" />
              <button className="bg-indigo-600 px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} LogiShip Technologies Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
