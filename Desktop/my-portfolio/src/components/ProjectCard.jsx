const ProjectCard = ({ project }) => {
  return (
    <div className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-xl">
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((item, index) => (
          <span key={index} className="text-[10px] uppercase tracking-wider font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
            {item}
          </span>
        ))}
      </div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {project.description}
      </p>
      <a 
        href={project.link} 
        className="text-sm font-semibold text-white inline-flex items-center gap-2 hover:underline"
      >
        Lihat Kode →
      </a>
    </div>
  );
};

export default ProjectCard;