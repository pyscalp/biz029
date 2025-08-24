import React from 'react';
import { Link } from 'react-router-dom';
import { getIcon } from '../utils/helpers';
import { navLinks, socialLinks } from '../utils/constants';

/**
 * Footer component for navigation and social links.
 */
const Footer = () => {
  return (
    <footer className="bg-dark text-light py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold text-primary mb-4">Tentang Jatuh Cinta Pada Dia</h3>
          <p className="text-sm">
            Membantu Anda menemukan dan menumbuhkan koneksi yang bermakna dalam hidup.
            Jelajahi perjalanan cinta dan kebahagiaan bersama kami.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-semibold mb-4">Navigasi</h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-light hover:text-primary transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links & Contact */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex justify-center md:justify-start space-x-4 mb-6">
            {socialLinks.map((link) => {
              const Icon = getIcon(link.icon);
              return Icon ? (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light hover:text-primary transition-colors duration-300"
                  aria-label={link.name}
                >
                  <Icon size={24} />
                </a>
              ) : null;
            })}
          </div>
          <h4 className="text-xl font-semibold mb-4">Kontak</h4>
          <p className="text-sm">Email: info@tentangjatuhcinta.com</p>
          <p className="text-sm">Phone: +62 812 3456 7890</p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Tentang Jatuh Cinta Pada Dia. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;