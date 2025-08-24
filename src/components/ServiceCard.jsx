import React from 'react';
import { getIcon } from '../utils/helpers';
import { Check } from 'lucide-react';
import Card from './Card'; // Assuming Card component is available

/**
 * Service Card component.
 * @param {object} props - Component props.
 * @param {string} props.title - Title of the service.
 * @param {string} props.description - Description of the service.
 * @param {string} props.icon - Lucide icon name for the service.
 * @param {string} props.price - Price information for the service.
 * @param {string[]} props.features - Array of features for the service.
 */
const ServiceCard = ({ title, description, icon, price, features }) => {
  const Icon = getIcon(icon);

  return (
    <Card className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      {Icon && <Icon size={48} className="text-primary mb-4" />}
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      <div className="text-lg font-bold text-secondary mb-4">{price}</div>
      <ul className="text-gray-700 text-sm space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center justify-center">
            <Check size={16} className="text-primary mr-2" />
            {feature}
          </li>
        ))}
      </ul>
      {/* <Button variant="primary" className="w-full">Pelajari Lebih Lanjut</Button> */}
    </Card>
  );
};

export default ServiceCard;