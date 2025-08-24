import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react'; // Specific icons for values
import Card from '../components/Card';
import { teamMembers } from '../utils/constants';

/**
 * About Us page component.
 */
const About = () => {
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
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <motion.section className="mb-16" variants={itemVariants}>
          <Card className="p-8">
            <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Kisah Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              "Tentang Jatuh Cinta Pada Dia" lahir dari keyakinan mendalam bahwa setiap individu berhak mengalami hubungan yang penuh makna dan kebahagiaan. Kami memahami bahwa perjalanan cinta tidak selalu mulus, dan seringkali membutuhkan panduan, dukungan, serta pemahaman yang lebih dalam.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Didirikan pada tahun 2020, kami memulai dengan misi sederhana: menjadi jembatan bagi mereka yang mencari kejelasan, pertumbuhan, dan koneksi yang lebih kuat dalam hidup mereka. Dari sesi konsultasi personal hingga workshop interaktif, kami berkomitmen untuk menyediakan alat dan wawasan yang memberdayakan Anda untuk membangun hubungan yang sehat dan berkelanjutan.
            </p>
          </Card>
        </motion.section>

        {/* Mission & Vision */}
        <motion.section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8" variants={itemVariants}>
          <Card className="p-8">
            <h2 className="text-3xl font-semibold text-secondary mb-6 text-center">Misi Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Memberdayakan individu untuk memahami, menumbuhkan, dan merayakan hubungan yang sehat dan bermakna melalui bimbingan ahli, pendidikan, dan dukungan komunitas yang empatik.
            </p>
          </Card>
          <Card className="p-8">
            <h2 className="text-3xl font-semibold text-secondary mb-6 text-center">Visi Kami</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Menjadi sumber terkemuka dan terpercaya bagi siapa pun yang ingin memperdalam koneksi emosional, membangun fondasi cinta yang kuat, dan mencapai kebahagiaan dalam setiap aspek hubungan mereka.
            </p>
          </Card>
        </motion.section>

        {/* Values */}
        <motion.section className="mb-16" variants={itemVariants}>
          <h2 className="text-3xl font-semibold text-center text-dark mb-8">Nilai-nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <Heart size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Empati</h3>
              <p className="text-gray-700 text-sm">Kami mendengarkan dengan hati dan memahami setiap cerita.</p>
            </Card>
            <Card className="p-6 text-center">
              <Users size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Koneksi</h3>
              <p className="text-gray-700 text-sm">Membangun jembatan antar individu dan komunitas.</p>
            </Card>
            <Card className="p-6 text-center">
              <Globe size={48} className="text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Integritas</h3>
              <p className="text-gray-700 text-sm">Menyediakan bimbingan yang jujur dan profesional.</p>
            </Card>
            <Card className="p-6 text-center">
              <Building size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-dark mb-2">Pertumbuhan</h3>
              <p className="text-gray-700 text-sm">Mendorong perkembangan pribadi dan hubungan yang berkelanjutan.</p>
            </Card>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section variants={itemVariants}>
          <h2 className="text-3xl font-semibold text-center text-dark mb-8">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-secondary"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-dark mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-2">{member.role}</p>
                <p className="text-gray-700 text-sm">{member.bio}</p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;