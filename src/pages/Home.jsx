import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { services, testimonials } from '../utils/constants';

/**
 * Home page component with Hero, Services preview, Testimonials, and CTA.
 */
const Home = () => {
  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const headlineVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5,
        staggerChildren: 0.1,
        ease: 'easeOut',
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.2,
        when: 'beforeChildren',
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}></div> {/* Placeholder for a real image */}
        <div className="relative z-10 text-light px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight"
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
          >
            {"Temukan".split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-2" variants={wordVariants}>
                {word}
              </motion.span>
            ))}
            <br />
            {"Koneksi Sejati".split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-2" variants={wordVariants}>
                {word}
              </motion.span>
            ))}
            <br />
            {"Dalam Hidup Anda".split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-2" variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            Kami membimbing Anda melalui perjalanan memahami, menumbuhkan, dan merayakan hubungan yang bermakna.
          </motion.p>
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            <Link to="/services">
              <Button variant="outline" className="text-light border-light hover:bg-light hover:text-primary">
                Jelajahi Layanan Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <motion.section
        className="py-16 bg-white"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-serif font-bold text-center text-dark mb-12"
            variants={itemVariants}
          >
            Layanan Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </div>
          <motion.div className="text-center mt-12" variants={itemVariants}>
            <Link to="/services">
              <Button variant="primary">Lihat Semua Layanan</Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-16 bg-light"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-serif font-bold text-center text-dark mb-12"
            variants={itemVariants}
          >
            Apa Kata Klien Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <motion.section
        className="py-16 bg-primary text-light text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
      >
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-serif font-bold mb-6"
            variants={itemVariants}
          >
            Siap Memulai Perjalanan Anda?
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Jangan biarkan keraguan menghalangi Anda. Hubungi kami hari ini untuk konsultasi gratis dan temukan potensi penuh dalam hubungan Anda.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/contact">
              <Button variant="secondary" className="text-dark hover:bg-accent">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;