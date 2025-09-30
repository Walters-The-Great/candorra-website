import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Home, Building, Info, Phone } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Service', path: '/#services' },
  { name: 'Listings', path: '/listings' },
  { name: 'About Us', path: '/#about-us' },
  { name: 'Contact', path: '/#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, y: -50, transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className={`fixed w-full z-50 transition-all duration-300 ease-in-out ${
        isScrolled ? 'bg-white shadow-navbar text-dark-text' : 'bg-transparent text-gray-700'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-4 md:px-8">
        <Link to="/" className="text-2xl font-bold font-rozha-one">
          Candorra
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative group text-lg font-medium transition-colors duration-300 ${
                isScrolled ? 'hover:text-primary' : 'hover:text-primary-light'
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-0 w-0 h-0.5 ${
                  isScrolled ? 'bg-primary' : 'bg-primary-light'
                } transition-all duration-300 group-hover:w-full`}
              ></span>
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/login"
            className={`px-4 py-2 rounded-md border transition-all duration-300 ${
              isScrolled
                ? 'border-primary text-primary hover:bg-primary hover:text-white'
                : 'border-primary-light text-primary-light hover:bg-primary-light hover:text-dark-text'
            }`}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className={`px-4 py-2 rounded-md transition-all duration-300 ${
              isScrolled
                ? 'bg-primary text-white hover:bg-primary-dark'
                : 'bg-primary-light text-dark-text hover:bg-primary'
            }`}
          >
            Sign up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-2xl">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`md:hidden absolute top-full left-0 w-full ${
              isScrolled ? 'bg-white text-dark-text' : 'bg-primary-dark text-white'
            } shadow-lg py-4`}
          >
            <div className="flex flex-col items-center space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-medium hover:text-primary transition-colors duration-300`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 mt-4 w-full px-4">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full text-center px-4 py-2 rounded-md border transition-all duration-300 ${
                    isScrolled
                      ? 'border-primary text-primary hover:bg-primary hover:text-white'
                      : 'border-primary-light text-primary-light hover:bg-primary-dark'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full text-center px-4 py-2 rounded-md transition-all duration-300 ${
                    isScrolled
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-primary-light text-dark-text hover:bg-primary'
                  }`}
                >
                  Sign up
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
