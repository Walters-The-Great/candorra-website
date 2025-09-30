import React from "react";
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import PropertyCard from "../components/PropertyCard";
import { Link } from "react-router-dom";

const Desktop2 = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const latestListings = [
    {
      id: 1,
      title: "Luxury Apartment",
      location: "New York, USA",
      beds: 8,
      sqft: "10*10",
      rooms: 6,
      price: 629000,
      image: "/assets/images/rectangle_27.png",
    },
    {
      id: 2,
      title: "Modern Villa",
      location: "Los Angeles, USA",
      beds: 6,
      sqft: "12*15",
      rooms: 7,
      price: 850000,
      image: "/assets/images/rectangle_30.png",
    },
    {
      id: 3,
      title: "Cozy Family Home",
      location: "Chicago, USA",
      beds: 4,
      sqft: "8*10",
      rooms: 5,
      price: 450000,
      image: "/assets/images/rectangle_29.png",
    },
  ];

  const featuredProperties = [
    {
      id: 1,
      title: "Spacious Family House",
      location: "New York, USA",
      beds: 8,
      sqft: "10*10",
      rooms: 6,
      price: 629000,
      image: "/assets/images/frame_18.png",
    },
    {
      id: 2,
      title: "Elegant Townhouse",
      location: "New York, USA",
      beds: 8,
      sqft: "10*10",
      rooms: 6,
      price: 629000,
      image: "/assets/images/frame_18_1.png",
    },
    {
      id: 3,
      title: "Modern Condo",
      location: "New York, USA",
      beds: 8,
      sqft: "10*10",
      rooms: 6,
      price: 629000,
      image: "/assets/images/frame_18_2.png",
    },
    {
      id: 4,
      title: "Luxury Penthouse",
      location: "New York, USA",
      beds: 8,
      sqft: "10*10",
      rooms: 6,
      price: 629000,
      image: "/assets/images/frame_22.png",
    },
  ];

  const testimonialCards = [
    {
      id: 1,
      name: "Ariyana Aly",
      role: "Top Customer",
      date: "02-04-2022",
      quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Vestibulum ante ipsum primis.",
      avatar: "/assets/images/ellipse_9_1.svg", // Placeholder, replace with actual image
    },
    {
      id: 2,
      name: "John Doe",
      role: "Satisfied Client",
      date: "15-03-2023",
      quote: "The service was exceptional, and they helped me find my dream home quickly and efficiently.",
      avatar: "/assets/images/ellipse_9_2.svg", // Placeholder
    },
    {
      id: 3,
      name: "Jane Smith",
      role: "Happy Buyer",
      date: "20-01-2024",
      quote: "Professional and trustworthy. I highly recommend Candorra for all your real estate needs.",
      avatar: "/assets/images/ellipse_9_3.svg", // Placeholder
    },
    {
      id: 4,
      name: "Michael Brown",
      role: "Investor",
      date: "10-11-2023",
      quote: "Great market insights and excellent property options. A truly reliable partner.",
      avatar: "/assets/images/ellipse_9_4.svg", // Placeholder
    },
  ];

  return (
    <div className="min-h-screen bg-white text-dark-text">
      {/* Hero Section */}
      <section
        id="hero"
        className="relative h-[700px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url(/assets/images/rectangle_3.png)" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="container mx-auto relative z-10 text-center md:text-left">
          <motion.h1
            className="text-4xl md:text-6xl font-bold font-rozha-one leading-tight mb-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Candorra Asset <br /> And Development
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto md:mx-0 mb-8 leading-relaxed"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            At Candorra, we specialize in real estate investment, property
            development, and asset management. Our mission is to deliver
            sustainable projects that blend innovation, quality, and long-term
            value.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/listings"
              className="inline-flex items-center bg-primary text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-primary-dark transition-colors duration-300"
            >
              Explore Properties <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Search Bar Section (Integrated into Hero for better UX) */}
      <motion.section
        id="hero-search"
        className="container mx-auto -mt-16 relative z-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-white border border-primary-light shadow-lg rounded-lg p-6 flex flex-col md:flex-row items-center justify-around space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <MapPin size={20} className="text-primary" />
            <input
              type="text"
              placeholder="Location (city, neighbourhood)"
              className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full"
            />
          </div>
          <select className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-auto">
            <option>Property type</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>House</option>
          </select>
          <select className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-auto">
            <option>Status</option>
            <option>For Sale</option>
            <option>For Rent</option>
          </select>
          <select className="p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full md:w-auto">
            <option>Price Range</option>
            <option>$100k - $300k</option>
            <option>$300k - $600k</option>
            <option>$600k+</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-6 py-2 rounded-md font-semibold hover:bg-primary-dark transition-colors duration-300 w-full md:w-auto"
          >
            Search
          </motion.button>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        id="services"
        className="container mx-auto section-padding"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold font-rozha-one text-primary mb-4">
          Our Services
        </motion.h2>
        <motion.h3 variants={itemVariants} className="text-2xl font-semibold text-dark-text mb-8">
          We’re Here To Help You To Find Your Dream House.
        </motion.h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              We create exceptional residential, commercial, and mixed-use spaces
              built on innovation, integrity, and sustainability. Every project is
              designed to inspire, endure, and foster thriving communities.
            </p>
            <ul className="space-y-3">
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Advance property search
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Expert Agents
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Markets Insights
              </motion.li>
            </ul>
          </motion.div>
          <motion.div variants={itemVariants} className="relative flex justify-center lg:justify-end">
            <img
              src="/assets/images/rectangle_14.png"
              alt="Service Image 1"
              className="w-full md:w-3/4 lg:w-2/3 rounded-lg shadow-lg transform  transition-transform duration-500"
            />
            <img
              src="/assets/images/rectangle_15.png"
              alt="Service Image 2"
              className="absolute bottom-0 left-0 w-2/3 md:w-1/2 lg:w-2/5 rounded-lg shadow-xl transform  transition-transform duration-500"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Benefits Section (Why Choose Us) */}
      <motion.section
        id="benefits"
        className="container mx-auto section-padding"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold font-rozha-one text-primary mb-4">
          Benefits
        </motion.h2>
        <motion.h3 variants={itemVariants} className="text-2xl font-semibold text-dark-text mb-8">
          Why choose us
        </motion.h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              At Candorra, we combine innovation, integrity, and expertise to
              create exceptional properties that not only inspire but also
              endure the test of time. With a commitment to quality and
              sustainability, we develop space that enhance lifestyles,
              strengthen communities, and deliver lasting value for generations
              to come.
            </p>
            <ul className="space-y-3">
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Trusted Developer
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Outstanding properties
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> A safe and trustworthy
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Buy with Confidence
              </motion.li>
              <motion.li variants={itemVariants} className="flex items-center text-lg text-gray-800">
                <Star size={20} className="text-primary mr-3" /> Market Leading research
              </motion.li>
            </ul>
          </motion.div>
          <motion.div variants={itemVariants} className="relative flex justify-center lg:justify-start">
            <div className="relative w-full md:w-3/4 lg:w-2/3 h-96 flex items-center justify-center">
              {/* Background card behind image */}
              <div
                className="absolute top-[-60px] left-10 md:left-16 lg:left-[120px] w-[85%] h-[445px] rounded-xl"
                style={{ backgroundColor: '#908220', zIndex: 0 }}
              ></div>
              {/* Main image card */}
              <div className="relative w-full h-full rounded-lg overflow-hidden shadow-xl z-10">
                <img
                  src="/assets/images/rectangle_25.png"
                  alt="Benefits Image"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 flex flex-col">
                  <h4 className="text-white text-2xl font-semibold mb-1">100+ Employee</h4>
                  <div className="flex items-center text-white text-sm">
                    <Star size={16} className="text-yellow-400 mr-1" />
                    <span>5.0 (39.9k reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="bg-primary-light rounded-lg p-8 mt-12 grid grid-cols-2 md:grid-cols-5 gap-6 text-center"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <p className="text-3xl font-bold text-dark-text">500 +</p>
            <p className="text-lg text-gray-700">Properties Listed</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-3xl font-bold text-dark-text">5000 +</p>
            <p className="text-lg text-gray-700">Happy Clients</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-3xl font-bold text-dark-text">2000M +</p>
            <p className="text-lg text-gray-700">Sold Properties</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-3xl font-bold text-dark-text">24/7</p>
            <p className="text-lg text-gray-700">Customer Support</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <p className="text-3xl font-bold text-dark-text">3+</p>
            <p className="text-lg text-gray-700">over 3 countries</p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Featured Properties Section */}
      <motion.section
        id="featured-properties"
        className="container mx-auto section-padding"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex justify-between items-center mb-8">
          <motion.h2 variants={itemVariants} className="text-4xl font-bold font-rozha-one text-dark-text">
            Featured Properties
          </motion.h2>
          <motion.div variants={itemVariants}>
            <Link
              to="/listings"
              className="text-primary text-lg font-semibold hover:underline flex items-center"
            >
              Explore All <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={sectionVariants}
        >
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} onClick={() => {}} />
          ))}
        </motion.div>
      </motion.section>

      {/* Latest Listings Section - Redesigned */}
      <motion.section
        id="latest-listings"
        className="container mx-auto section-padding"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="flex justify-between items-center mb-6">
          <motion.h2 variants={itemVariants} className="text-lg md:text-xl font-semibold font-rozha-one text-dark-text">
            See our latest Listings
          </motion.h2>
          <motion.div variants={itemVariants}>
            <Link
              to="/listings"
              className="text-primary-light text-sm md:text-base font-semibold hover:underline flex items-center"
              style={{ color: '#908220' }}
            >
              Explore All
            </Link>
          </motion.div>
        </div>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
          {/* Left Card */}
          <motion.div
            variants={itemVariants}
            className="flex-1 max-w-xs rounded-2xl shadow-lg overflow-hidden bg-white"
            style={{ minWidth: '220px' }}
          >
            <img src={latestListings[0].image} alt={latestListings[0].title} className="w-full h-72 object-cover" />
          </motion.div>
          {/* Middle 2x2 Grid */}
          <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4 max-w-md">
            <motion.div
              variants={itemVariants}
              className="rounded-2xl shadow-lg overflow-hidden bg-white"
            >
              <img src={latestListings[1].image} alt={latestListings[1].title} className="w-full h-36 object-cover" />
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="rounded-2xl shadow-lg overflow-hidden bg-white"
            >
              <img src={latestListings[2].image} alt={latestListings[2].title} className="w-full h-36 object-cover" />
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="rounded-2xl shadow-lg overflow-hidden bg-white col-span-2"
            >
              <img src="/assets/images/rectangle_31.png" alt="Listing" className="w-full h-36 object-cover" />
            </motion.div>
          </div>
          {/* Right Card */}
          <motion.div
            variants={itemVariants}
            className="flex-1 max-w-xs rounded-2xl shadow-lg overflow-hidden bg-white"
            style={{ minWidth: '220px' }}
          >
            <img src="/assets/images/frame_18_2.png" alt="Listing" className="w-full h-72 object-cover" />
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section - Background sized to cards and title, half-height */}
      <section
        id="testimonials"
        className="relative py-12 md:py-20 mb-[100px]"
      >
        <div className="container mx-auto px-4 relative">
          <div className="relative w-full flex flex-col md:flex-row gap-6 justify-center items-stretch">
            {/* Background image behind title and cards, half card height */}
            <div
              className="absolute left-1/2 transform -translate-x-1/2 z-0"
              style={{
                top: 0,
                height: 'calc(50% + 2.5rem)',
                minHeight: '120px',
                maxHeight: '220px',
                width: `calc(${testimonialCards.length} * 260px + ${(testimonialCards.length - 1) * 6.5}rem)`,
                maxWidth: '100vw',
              }}
            >
              <img
                src="/assets/images/rectangle_25.png"
                alt="Testimonials Background"
                className="w-full h-full object-cover object-center rounded-xl"
                style={{
                  filter: 'brightness(0.85)',
                  borderRadius: '1rem',
                  width: '100%',
                  height: '100%',
                }}
              />
            </div>
            <div className="relative w-full z-10">
              <h2 className="text-white text-3xl md:text-5xl font-bold font-poppins mb-8 ml-8 text-center md:text-left" style={{textShadow: '0 2px 8px rgba(0,0,0,0.25)'}}>
                See what our customers<br />said about us
              </h2>
              <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
                {testimonialCards.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="bg-[#FAF3C0] p-5 rounded-xl shadow-lg flex flex-col w-full md:w-1/4 min-w-[220px] max-w-xs"
                    style={{backdropFilter: 'blur(0.5px)'}}
                  >
                    <div className="flex items-center mb-3">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full border-2 border-primary mr-3 object-cover"
                      />
                      <div>
                        <p className="font-semibold text-base text-dark-text leading-tight">{testimonial.name}</p>
                        <p className="text-xs text-gray-600">{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{testimonial.quote}</p>
                    <p className="text-xs text-gray-500 mt-auto">Date: {testimonial.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section (Placeholder for more detailed content) */}
      {/* <motion.section
        id="about-us"
        className="container mx-auto section-padding text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold font-rozha-one text-primary mb-4">
          About Us
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto mb-8">
          Candorra Asset And Development is a leading real estate firm dedicated to creating sustainable and valuable properties.
          With years of experience, our mission is to innovate and build thriving communities.
        </motion.p>
        <motion.img
          variants={itemVariants}
          src="/assets/images/rectangle_31.png" // Example image
          alt="About Us"
          className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
        />
      </motion.section> */}

      {/* Contact Section (Placeholder for a contact form or map) */}
      {/* <motion.section
        id="contact"
        className="container mx-auto section-padding text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-bold font-rozha-one text-primary mb-4">
          Contact Us
        </motion.h2>
        <motion.p variants={itemVariants} className="text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto mb-8">
          Have questions or want to learn more? Reach out to us!
        </motion.p>
        <motion.div variants={itemVariants} className="bg-gray-50 p-8 rounded-lg shadow-md max-w-xl mx-auto">
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input type="text" id="name" placeholder="Your Name" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input type="email" id="email" placeholder="Your Email" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" rows="5" placeholder="Your Message" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors duration-300"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.section> */}
    </div>
  );
};

export default Desktop2;
