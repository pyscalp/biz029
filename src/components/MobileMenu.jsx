import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { navLinks } from '../utils/constants';

/**
 * Mobile menu overlay component.
 * @param {object} props - Component props.
 * @param {boolean} props.isOpen - Whether the menu is open.
 * @param {function} props.onClose - Function to close the menu.
 */
const MobileMenu = ({ isOpen, onClose }) => {
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 120, damping: 20 } },
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-dark bg-opacity-95 z-50 flex flex-col items-center justify-center p-4"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={menuVariants}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-light hover:text-primary transition-colors">
        <X size={32} />
      </button>
      <nav className="flex flex-col space-y-8 text-2xl">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-light hover:text-primary transition-colors duration-300 ${isActive ? 'font-bold text-primary' : ''}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </motion.div>
  );
};

export default MobileMenu;