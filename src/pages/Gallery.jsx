import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GalleryImage from '../components/GalleryImage';
import { galleryImages } from '../utils/constants';
import { X } from 'lucide-react';

/**
 * Gallery page component with image grid and simple lightbox.
 */
const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all'); // Simple category filter

  const categories = ['all', 'Koneksi', 'Pertumbuhan', 'Inspirasi']; // Example categories

  // For a real app, you'd filter based on image metadata
  const filteredImages = galleryImages.filter((_, index) => {
    if (categoryFilter === 'all') return true;
    if (categoryFilter === 'Koneksi' && (index === 0 || index === 3 || index === 5)) return true;
    if (categoryFilter === 'Pertumbuhan' && (index === 1 || index === 4 || index === 7)) return true;
    if (categoryFilter === 'Inspirasi' && (index === 2 || index === 6)) return true;
    return false;
  });

  const openLightbox = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-light py-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-4xl md:text-5xl font-serif font-bold text-center text-dark mb-12"
          variants={itemVariants}
        >
          Galeri Inspirasi
        </motion.h1>

        {/* Category Filter */}
        <motion.div className="flex flex-wrap justify-center gap-4 mb-12" variants={itemVariants}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ease-in-out
                ${categoryFilter === category
                  ? 'bg-primary text-light shadow-md'
                  : 'bg-gray-200 text-dark hover:bg-gray-300'
                }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
        >
          {filteredImages.map((image, index) => (
            <GalleryImage
              key={index}
              src={image}
              alt={`Galeri Gambar ${index + 1}`}
              onClick={() => openLightbox(image)}
            />
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-dark bg-opacity-90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-3xl max-h-[90vh] bg-white rounded-lg overflow-hidden shadow-xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
            >
              <img
                src={selectedImage}
                alt="Selected Gallery Image"
                className="w-full h-full object-contain"
              />
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-light bg-dark bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
                aria-label="Close Lightbox"
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;