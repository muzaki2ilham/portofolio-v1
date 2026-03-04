const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-slate-950/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tighter">PORTFOLIO.</a>
        
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          {/* Tambahkan link lain jika ada section-nya */}
          
        </div>
        
        {/* Tombol Hire Me bisa diarahkan ke Email atau WhatsApp */}
        <a 
          href="mailto:iwancahsarean@gmail.com" 
          className="text-sm px-4 py-2 bg-white text-black rounded-full font-bold hover:bg-slate-200 transition-all"
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
};

export default Navbar;