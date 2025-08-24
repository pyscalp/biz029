import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} props.variant - The button style variant.
 * @param {string} props.className - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {boolean} props.disabled - Whether the button is disabled.
 * @param {function} props.onClick - Click event handler.
 * @param {'button' | 'submit' | 'reset'} props.type - Button type.
 */
const Button = ({ variant = 'primary', className = '', children, disabled = false, onClick, type = 'button' }) => {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-light hover:bg-opacity-90 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-dark hover:bg-opacity-90 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-primary text-primary hover:bg-primary hover:text-light focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-light hover:bg-opacity-90 focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;