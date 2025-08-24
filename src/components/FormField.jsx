import React from 'react';

/**
 * Reusable FormField component for input and textarea.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.id - The HTML id for the input field.
 * @param {string} props.type - The type of input ('text', 'email', 'password', 'textarea').
 * @param {object} props.register - React Hook Form register function.
 * @param {object} props.error - React Hook Form error object for this field.
 * @param {string} props.placeholder - Placeholder text for the input.
 * @param {string} props.className - Additional CSS classes for the input.
 */
const FormField = ({ label, id, type = 'text', register, error, placeholder = '', className = '' }) => {
  const inputClasses = `w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${
    error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-primary'
  } ${className}`;

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-dark text-sm font-semibold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          rows="4"
          placeholder={placeholder}
          {...register}
          className={inputClasses}
        ></textarea>
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          {...register}
          className={inputClasses}
        />
      )}
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};

export default FormField;