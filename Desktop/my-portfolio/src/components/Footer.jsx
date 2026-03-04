import React from 'react';

const Footer = () => {
  return (
    <footer className="py-10 border-t border-slate-900 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Akhmad Ilham Muzaki. Built with React & Tailwind.
        </p>
        
        <div className="flex gap-6 text-sm font-medium text-slate-400">
          <a href="https://github.com/muzaki2ilham" target="_blank" className="hover:text-white transition-colors">Github</a>
          <a href="https://linkedin.com/in/username" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="mailto:iwancahsarean@gmail.com" className="hover:text-white transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;