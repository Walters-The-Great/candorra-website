import React, { useState } from "react";
import { MapPin, Bed, Bath, Ruler, Calendar, Home, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Frame45 = ({ property, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) {
    return <div className="p-4 text-center text-gray-600">No property data available.</div>;
  }

  const {
    title,
    location,
    beds,
    baths,
    sqft,
    price,
    gallery,
    details,
    description,
    agent,
  } = property;

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % gallery.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + gallery.length) % gallery.length);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <motion.h2
        className="text-3xl font-bold font-rozha-one text-dark-text mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>

      {/* Image Gallery Section */}
      <motion.section
        id="image-gallery"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
          <img
            src={gallery[currentImageIndex]}
            alt={`Property Main - ${title}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-primary text-white px-3 py-1 rounded-md text-sm">
            {currentImageIndex + 1}/{gallery.length}
          </div>
          {gallery.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute top-1/2 left-2 -translate-y-1/2 bg-primary text-white p-2 rounded-full opacity-80 hover:opacity-100 transition-opacity"
              >
                &lt;
              </button>
              <button
                onClick={handleNextImage}
                className="absolute top-1/2 right-2 -translate-y-1/2 bg-primary text-white p-2 rounded-full opacity-80 hover:opacity-100 transition-opacity"
              >
                &gt;
              </button>
            </>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {gallery.slice(0, 4).map((img, index) => (
            <div key={index} className="h-32 md:h-48 rounded-lg overflow-hidden shadow-sm cursor-pointer" onClick={() => setCurrentImageIndex(index)}>
              <img src={img} alt={`Property Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </motion.section>

      {/* Property Overview Section */}
      <motion.section
        id="property-overview"
        className="mb-8"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-2xl font-bold text-dark-text mb-2">${price.toLocaleString()}</h3>
        <p className="text-gray-600 text-sm mb-4">{location}</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center p-3 bg-gray-50 rounded-md shadow-sm">
            <Bed size={24} className="text-primary mb-1" />
            <span className="font-bold text-lg">{beds}</span>
            <span className="text-sm text-gray-600">Beds</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-gray-50 rounded-md shadow-sm">
            <Bath size={24} className="text-primary mb-1" />
            <span className="font-bold text-lg">{baths}</span>
            <span className="text-sm text-gray-600">Baths</span>
          </div>
          <div className="flex flex-col items-center p-3 bg-gray-50 rounded-md shadow-sm">
            <Ruler size={24} className="text-primary mb-1" />
            <span className="font-bold text-lg">{sqft}</span>
            <span className="text-sm text-gray-600">Sqft</span>
          </div>
        </div>
      </motion.section>

      {/* Property Details Section */}
      <motion.section
        id="property-details"
        className="mb-8"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xl font-bold text-dark-text mb-4">Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <Home size={16} className="mr-2" /> {details.type}
          </span>
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <Calendar size={16} className="mr-2" /> Built in {details.built}
          </span>
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <Ruler size={16} className="mr-2" /> {details.lotAcres} Acres Lot
          </span>
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <Ruler size={16} className="mr-2" /> {details.lotMetres.toLocaleString()} Metres
          </span>
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <DollarSign size={16} className="mr-2" /> {details.pricePerSqft}/Sqft
          </span>
          <span className="bg-primary-light text-dark-text px-3 py-2 rounded-md flex items-center">
            <DollarSign size={16} className="mr-2" /> {details.hoa}/Mo HOA
          </span>
        </div>
      </motion.section>

      {/* About This Property Section */}
      <motion.section
        id="about-property"
        className="mb-8"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xl font-bold text-dark-text mb-4">About This Property</h3>
        <p className="text-gray-700 leading-relaxed text-sm">
          {description}
        </p>
      </motion.section>

      {/* Listing Agent Contact Section */}
      <motion.section
        id="listing-agent-contact"
        className="bg-gray-50 p-6 rounded-lg shadow-md border border-primary-light"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xl font-bold text-dark-text mb-4">Listing Agent</h3>
        <p className="text-lg font-semibold text-dark-text">{agent.name}</p>
        <p className="text-sm text-gray-700">{agent.phone}</p>
        <p className="text-sm text-gray-700 mb-4">{agent.email}</p>

        <form className="space-y-4">
          <div>
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea
              id="message"
              rows="4"
              className="w-full p-3 rounded-md bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary resize-none text-gray-800"
              placeholder={`Hi ${agent.name}, I would like to know more about the listing of this property. I find it very attractive and it suite my taste`}
            ></textarea>
          </div>
          <motion.button
            type="submit"
            whileHover={{ backgroundColor: '#4A4210' }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-primary text-white py-3 rounded-md font-medium hover:bg-primary-dark transition-colors duration-300"
          >
            Send Message
          </motion.button>
        </form>
      </motion.section>
    </div>
  );
};

export default Frame45;
