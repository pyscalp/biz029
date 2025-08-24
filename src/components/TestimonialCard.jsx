import React from 'react';
import Card from './Card'; // Assuming Card component is available

/**
 * Testimonial Card component.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} props.title - The author's title/profession.
 * @param {string} props.image - URL of the author's image.
 */
const TestimonialCard = ({ quote, author, title, image }) => {
  return (
    <Card className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg">
      <img
        src={image}
        alt={author}
        className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-primary"
        loading="lazy"
      />
      <p className="text-gray-700 italic mb-4">"{quote}"</p>
      <h4 className="font-semibold text-dark">{author}</h4>
      <p className="text-sm text-gray-500">{title}</p>
    </Card>
  );
};

export default TestimonialCard;