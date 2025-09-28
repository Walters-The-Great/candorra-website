import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaYoutube, FaInstagram, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setIsValidEmail(validateEmail(e.target.value));
  };
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (isValidEmail && email) {
      alert("Subscribed successfully!");
      setEmail("");
    } else {
      alert("Please enter a valid email address.");
    }
  };

  return (
    <footer id="footer" className="bg-[#908220] pt-24 pb-12 relative">
      {/* Newsletter Box */}
      <div className="absolute left-1/2 -top-12 transform -translate-x-1/2 w-[90%] md:w-[700px] bg-white rounded-xl shadow-lg px-8 py-6 flex flex-col md:flex-row items-center justify-between z-10 border border-[#f3e9c7]">
        <h4 className="w-full md:w-auto text-center md:text-left font-semibold text-lg mb-4 md:mb-0">Subscribe for any news updates</h4>
        <form onSubmit={handleSubscribe} className="flex w-full md:w-auto items-center gap-4">
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={handleEmailChange}
            className="border-b border-gray-400 outline-none px-2 py-1 w-full md:w-64 text-sm bg-transparent"
          />
          <button
            type="submit"
            className="bg-[#FAF3C0] border border-[#908220] text-[#908220] rounded-md px-5 py-1 font-semibold shadow-sm hover:bg-[#908220] hover:text-white transition-colors duration-200"
          >
            Subscribe
          </button>
        </form>
      </div>
      {/* Footer Main */}
      <div className="container mx-auto px-4 pt-16 grid grid-cols-1 md:grid-cols-5 gap-8 text-[#222]">
        <div className="col-span-1">
          <h3 className="font-bold mb-2 text-base">Real estate website</h3>
          <p className="text-xs leading-relaxed mb-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm">Company</h4>
          <ul className="space-y-1 text-xs">
            <li><Link to="/#about-us">About us</Link></li>
            <li><Link to="/#benefits">Why choose us</Link></li>
            <li><Link to="/#testimonials">Testimonial</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm">Resources</h4>
          <ul className="space-y-1 text-xs">
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-conditions">Terms & Condition</Link></li>
            <li><Link to="/#contact">Contact us</Link></li>
          </ul>
        </div>
        <div className="col-span-1 md:col-span-2">
          <h4 className="font-semibold mb-2 text-sm">Follow us</h4>
          <ul className="space-y-2 text-xs flex flex-col">
            <li className="flex items-center gap-2"><FaYoutube className="text-[#fff] bg-[#908220] rounded-full p-1" size={18}/> <span>You tube</span></li>
            <li className="flex items-center gap-2"><FaInstagram className="text-[#fff] bg-[#908220] rounded-full p-1" size={18}/> <span>Instagram</span></li>
            <li className="flex items-center gap-2"><FaFacebookF className="text-[#fff] bg-[#908220] rounded-full p-1" size={18}/> <span>Facebook</span></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
