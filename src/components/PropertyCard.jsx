import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Bed, Ruler, Home } from 'lucide-react';

const PropertyCard = ({ property, onClick }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className="bg-white shadow-card rounded-t-lg overflow-hidden cursor-pointer group hover:shadow-card-hover transition-shadow duration-300"
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(property)}
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={property.image}
          alt={property.location}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <span className="absolute bottom-4 left-4 text-white text-lg font-semibold">
          ${property.price.toLocaleString()}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin size={18} className="mr-2 text-primary" />
          <span>{property.location}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-sm text-gray-700">
          <div className="flex items-center">
            <Bed size={16} className="mr-1 text-primary" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center">
            <Ruler size={16} className="mr-1 text-primary" />
            <span>{property.sqft} Sqft</span>
          </div>
          <div className="flex items-center">
            <Home size={16} className="mr-1 text-primary" />
            <span>{property.rooms} Rooms</span>
          </div>
        </div>
        <motion.button
          whileHover={{ backgroundColor: '#4A4210' }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 w-full bg-primary text-white py-2 rounded-md font-medium hover:bg-primary-dark transition-colors duration-300"
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
