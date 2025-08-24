import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import FormField from '../components/FormField';
import Button from '../components/Button';
import Card from '../components/Card';
import { simulateFormSubmission } from '../utils/helpers';

/**
 * Contact Us page component.
 */
const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [submissionStatus, setSubmissionStatus] = useState(null); // null, 'success', 'error'
  const [submissionMessage, setSubmissionMessage] = useState('');

  const onSubmit = async (data) => {
    setSubmissionStatus(null);
    setSubmissionMessage('');
    try {
      const result = await simulateFormSubmission(data);
      if (result.success) {
        setSubmissionStatus('success');
        setSubmissionMessage(result.message);
        reset(); // Clear form fields on success
      } else {
        setSubmissionStatus('error');
        setSubmissionMessage(result.message);
      }
    } catch (error) {
      setSubmissionStatus('error');
      setSubmissionMessage("Terjadi kesalahan saat mengirim pesan.");
      console.error("Form submission error:", error);
    }
  };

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
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.section variants={itemVariants}>
            <Card className="p-8 h-full flex flex-col justify-center">
              <h2 className="text-3xl font-semibold text-primary mb-6">Informasi Kontak</h2>
              <div className="space-y-6 text-lg text-gray-700">
                <div className="flex items-center">
                  <Mail size={24} className="text-secondary mr-4" />
                  <span>info@tentangjatuhcinta.com</span>
                </div>
                <div className="flex items-center">
                  <Phone size={24} className="text-secondary mr-4" />
                  <span>+62 812 3456 7890</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={24} className="text-secondary mr-4" />
                  <span>Jl. Kasih Sayang No. 123, Jakarta, Indonesia</span>
                </div>
              </div>

              <h3 className="text-2xl font-semibold text-dark mt-10 mb-4">Jam Operasional</h3>
              <p className="text-lg text-gray-700">Senin - Jumat: 09:00 - 17:00 WIB</p>
              <p className="text-lg text-gray-700">Sabtu: 09:00 - 14:00 WIB</p>
              <p className="text-lg text-gray-700">Minggu: Tutup</p>

              <h3 className="text-2xl font-semibold text-dark mt-10 mb-4">Temukan Kami di Peta</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden">
                {/* Placeholder for Google Maps iframe */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.303960010901!2d106.820691314769!3d-6.22177499549303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4d9c7a2b1%3A0x1e3e3e3e3e3e3e3e!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location"
                ></iframe>
              </div>
            </Card>
          </motion.section>

          {/* Contact Form */}
          <motion.section variants={itemVariants}>
            <Card className="p-8">
              <h2 className="text-3xl font-semibold text-primary mb-6 text-center">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  label="Nama Lengkap"
                  id="name"
                  type="text"
                  placeholder="Masukkan nama Anda"
                  register={register('name', { required: 'Nama lengkap wajib diisi' })}
                  error={errors.name}
                />
                <FormField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="Masukkan email Anda"
                  register={register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Format email tidak valid',
                    },
                  })}
                  error={errors.email}
                />
                <FormField
                  label="Subjek"
                  id="subject"
                  type="text"
                  placeholder="Subjek pesan Anda"
                  register={register('subject', { required: 'Subjek wajib diisi' })}
                  error={errors.subject}
                />
                <FormField
                  label="Pesan Anda"
                  id="message"
                  type="textarea"
                  placeholder="Tulis pesan Anda di sini..."
                  register={register('message', { required: 'Pesan wajib diisi' })}
                  error={errors.message}
                />

                {submissionStatus && (
                  <div className={`p-3 rounded-md text-center ${
                    submissionStatus === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {submissionMessage}
                  </div>
                )}

                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </form>
            </Card>
          </motion.section>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;