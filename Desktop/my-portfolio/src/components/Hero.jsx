import React from 'react';
import { motion } from "framer-motion"; // Pastikan baris ini ada dan benar

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
      {/* Badge Animasi */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6 inline-block">
          Available for work
        </span>
      </motion.div>

      {/* Judul Utama - Perhatikan tag penutupnya harus motion.h1 */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
      >
        Halo, Saya <span className="text-blue-500">Ilham Muzaki</span>
      </motion.h1>

      {/* Deskripsi */}
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed mb-10"
      >
        Seorang junior<span className="text-white font-medium"> Full-Stack Developer</span> yang hobi membangun ekosistem web yang bersih, minimalis, dan fungsional menggunakan React Js atau PHP.
      </motion.p>

      {/* Tombol Aksi */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <motion.a 
          href="#projects" // Mengarah ke ID projects
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/25 cursor-pointer text-center"
        >
          Lihat Proyek
        </motion.a>
        <motion.a 
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 font-semibold rounded-lg transition-all cursor-pointer text-center"
        >
          Hubungi Saya
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero; // Baris ini wajib ada agar bisa dipanggil di App.jsx