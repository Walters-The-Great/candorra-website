import React, { useState, useEffect } from "react";
import { motion } from 'framer-motion';
import PropertyCard from "../components/PropertyCard";
import Modal from "../components/Modal";
import Frame45 from "./Frame45"; // Content for the modal
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { fetchProperties } from "../api/properties"; // Import the API utility

const Desktop3 = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [properties, setProperties] = useState([]);
  const [totalProperties, setTotalProperties] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const propertiesPerPage = 6; // Display 6 properties per page

  useEffect(() => {
    const getProperties = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchProperties(currentPage, propertiesPerPage);
        setProperties(response.data);
        setTotalProperties(response.total);
      } catch (err) {
        setError("Failed to fetch properties.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getProperties();
  }, [currentPage]);

  const totalPages = Math.ceil(totalProperties / propertiesPerPage);

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProperty(null);
  };

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto">
        <motion.h1
          className="text-4xl font-bold font-rozha-one text-center text-dark-text mb-10"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Latest Listings
        </motion.h1>

        {/* Search/Filter Bar */}
        <motion.div
          className="bg-primary-light p-6 rounded-lg shadow-md mb-10 flex flex-col md:flex-row items-center justify-around space-y-4 md:space-y-0 md:space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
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
        </motion.div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(propertiesPerPage)].map((_, index) => (
              <div key={index} className="bg-white shadow-card rounded-t-lg overflow-hidden animate-pulse">
                <div className="h-60 bg-gray-200"></div>
                <div className="p-4">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                  <div className="mt-6 h-10 bg-gray-200 rounded-md"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {error && <p className="text-center text-red-500 text-lg">{error}</p>}

        {!loading && !error && properties.length === 0 && (
          <p className="text-center text-gray-600 text-lg">No properties found.</p>
        )}

        {/* Property Grid */}
        {!loading && !error && properties.length > 0 && (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} onClick={handleViewDetails} />
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 space-x-2">
            <motion.button
              onClick={prevPage}
              disabled={currentPage === 1}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-md bg-primary-light text-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </motion.button>
            {Array.from({ length: totalPages }, (_, i) => (
              <motion.button
                key={i + 1}
                onClick={() => paginate(i + 1)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`px-4 py-2 rounded-md font-medium transition-colors duration-200 ${
                  currentPage === i + 1
                    ? 'bg-primary text-white'
                    : 'bg-primary-light text-dark-text hover:bg-primary hover:text-white'
                }`}
              >
                {i + 1}
              </motion.button>
            ))}
            <motion.button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-md bg-primary-light text-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        )}
      </div>

      {/* Property Detail Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        {selectedProperty ? <Frame45 property={selectedProperty} onClose={handleCloseModal} /> : null}
      </Modal>
    </div>
  );
};

export default Desktop3;
