import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiYoutube,
  FiMapPin, 
  FiPhone, 
  FiMail, 
  FiClock,
  FiCreditCard,
  FiShield,
  FiTruck,
  FiRefreshCw
} from 'react-icons/fi';
import { FaApple, FaGooglePlay } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          
          {/* Brand Column */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white mb-4 inline-block hover:text-primary transition-colors">
              Exclusive
            </Link>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Discover the best products at unbeatable prices. Quality guaranteed, fast delivery worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiFacebook size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiTwitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiInstagram size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiLinkedin size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <FiYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-primary transition-colors text-sm">
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 mb-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <FiMapPin className="text-primary mt-0.5 flex-shrink-0" size={16} />
                <span>123 Commerce Street, New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiPhone className="text-primary flex-shrink-0" size={16} />
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiMail className="text-primary flex-shrink-0" size={16} />
                <a href="mailto:support@exclusive.com" className="hover:text-primary transition-colors">
                  support@exclusive.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <FiClock className="text-primary flex-shrink-0" size={16} />
                <span>Mon - Fri: 9am - 6pm</span>
              </li>
            </ul>

            {/* Newsletter */}
            {/* <div className="mt-4">
              <p className="text-sm text-gray-400 mb-2">Subscribe to get offers</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm rounded-l-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
                />
                <button className="bg-primary hover:bg-red-600 px-4 py-2 rounded-r-lg text-sm font-semibold transition-colors">
                  Subscribe
                </button>
              </div>
            </div> */}
          </div>
        </div>

        {/* Features Row - Left Aligned */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-gray-800 text-left">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <FiTruck className="text-primary" size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">Free Shipping</p>
              <p className="text-xs text-gray-500">On orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <FiRefreshCw className="text-primary" size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">Easy Returns</p>
              <p className="text-xs text-gray-500">30-day return policy</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <FiShield className="text-primary" size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">Secure Payment</p>
              <p className="text-xs text-gray-500">100% secure checkout</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <FiCreditCard className="text-primary" size={18} />
            </div>
            <div>
              <p className="font-semibold text-sm">Best Prices</p>
              <p className="text-xs text-gray-500">Price match guarantee</p>
            </div>
          </div>
        </div>

        {/* Payment Methods & App Download - Left Aligned */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mt-8 pt-8 border-t border-gray-800">
          {/* Payment Methods - Left */}
          <div>
            <p className="text-sm text-gray-400 mb-3">Secure Payment Methods</p>
            <div className="flex flex-wrap gap-2">
              <div className="bg-white/10 rounded px-3 py-1.5">
                <span className="text-xs font-semibold">VISA</span>
              </div>
              <div className="bg-white/10 rounded px-3 py-1.5">
                <span className="text-xs font-semibold">MasterCard</span>
              </div>
              <div className="bg-white/10 rounded px-3 py-1.5">
                <span className="text-xs font-semibold">PayPal</span>
              </div>
              <div className="bg-white/10 rounded px-3 py-1.5">
                <span className="text-xs font-semibold">Amex</span>
              </div>
              <div className="bg-white/10 rounded px-3 py-1.5">
                <span className="text-xs font-semibold">Apple Pay</span>
              </div>
            </div>
          </div>

          {/* App Download - Right */}
          <div className="text-left md:text-right">
            <p className="text-sm text-gray-400 mb-3">Download Our App</p>
            <div className="flex gap-3">
              <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                <FaApple className="text-white" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Download on</p>
                  <p className="text-sm font-semibold">App Store</p>
                </div>
              </a>
              <a href="#" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                <FaGooglePlay className="text-white" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Get it on</p>
                  <p className="text-sm font-semibold">Google Play</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Left Aligned */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-left">
            <p className="text-gray-500 text-xs">
              &copy; {currentYear} Exclusive. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-2 md:mt-0">
              Designed with ❤️ for great shopping experience
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;