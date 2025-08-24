import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Component for a single gallery image with lazy loading and hover effects.
 * @param {object} props - Component props.
 * @param {string} props.src - Image source URL.
 * @param {string} props.alt - Alt text for the image.
 * @param {function} props.onClick - Click handler for lightbox.
 */
const GalleryImage = ({ src, alt, onClick }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-48 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-500">
          Loading...
        </div>
      )}
      <div className="absolute inset-0 bg-dark bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <p className="text-light text-lg font-semibold">{alt}</p>
      </div>
    </motion.div>
  );
};

export default GalleryImage;