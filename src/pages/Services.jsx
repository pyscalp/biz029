import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { services } from '../utils/constants';
import { Check } from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
          Layanan Kami
        </motion.h1>

        {/* Services Grid */}
        <motion.section className="mb-16" variants={itemVariants}>
          <p className="text-center text-lg text-gray-700 mb-10 max-w-3xl mx-auto">
            Kami menawarkan berbagai layanan yang dirancang untuk membantu Anda menavigasi kompleksitas hubungan dan mencapai kebahagiaan yang berkelanjutan.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Pricing & Features Overview */}
        <motion.section className="mb-16" variants={itemVariants}>
          <h2 className="text-3xl font-semibold text-center text-dark mb-8">Pilihan Paket</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Basic Package */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-lg p-8 text-center">
              <h3 className="text-2xl font-semibold text-primary mb-4">Paket Dasar</h3>
              <p className="text-4xl font-bold text-dark mb-6">Rp 450.000<span className="text-lg text-gray-500">/sesi</span></p>
              <ul className="text-left text-gray-700 space-y-3 mb-8">
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> 1 Sesi Konsultasi Personal</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Durasi 60 Menit</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Fokus pada Isu Spesifik</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Rekomendasi Awal</li>
              </ul>
              <Button variant="primary" className="w-full">Pilih Paket Ini</Button>
            </motion.div>

            {/* Premium Package */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg shadow-lg p-8 text-center border-2 border-primary">
              <h3 className="text-2xl font-semibold text-primary mb-4">Paket Premium</h3>
              <p className="text-4xl font-bold text-dark mb-6">Rp 1.500.000<span className="text-lg text-gray-500">/bulan</span></p>
              <ul className="text-left text-gray-700 space-y-3 mb-8">
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> 4 Sesi Konsultasi Personal</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Durasi 90 Menit per Sesi</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Akses Prioritas</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Materi Eksklusif</li>
                <li className="flex items-center"><Check size={20} className="text-secondary mr-3" /> Dukungan Chat</li>
              </ul>
              <Button variant="secondary" className="w-full">Pilih Paket Ini</Button>
            </motion.div>
          </div>
        </motion.section>

        {/* Custom Solutions CTA */}
        <motion.section
          className="bg-secondary text-dark p-10 rounded-lg text-center shadow-lg"
          variants={itemVariants}
        >
          <h2 className="text-3xl font-semibold mb-4">Butuh Solusi Kustom?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Jika Anda memiliki kebutuhan spesifik atau ingin mendiskusikan program yang disesuaikan, jangan ragu untuk menghubungi tim kami.
          </p>
          <Button variant="outline" className="border-dark text-dark hover:bg-dark hover:text-light">
            Diskusikan Kebutuhan Anda
          </Button>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Services;