import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto scroll-mt-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 text-center shadow-2xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Tertarik Berkolaborasi? 🤝
        </h2>
        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
          Saya selalu terbuka untuk diskusi mengenai proyek baru, peluang kreatif, atau sekadar menyapa. Jangan ragu untuk menghubungi saya!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {/* Tombol Email Utama */}
          <motion.a
            href="mailto:iwancahsarean@gmail.com" // Ganti dengan email aslimu
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all flex items-center gap-2"
          >
            Kirim Email
          </motion.a>

          {/* Tombol LinkedIn */}
          <motion.a
            href="https://linkedin.com/in/username" // Ganti dengan link LinkedIn kamu
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-all border border-slate-700"
          >
            LinkedIn
          </motion.a>
        </div>

        {/* Informasi Tambahan */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-center items-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-blue-500">📍</span> Berdomisili di Indonesia
          </div>
          <div className="flex items-center gap-2">
            <span className="text-blue-500">⏰</span> Respon dalam 24 Jam
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;