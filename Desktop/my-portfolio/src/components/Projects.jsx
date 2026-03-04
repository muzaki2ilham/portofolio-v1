import React, { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const Projects = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fungsi untuk mengambil data dari GitHub
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/users/muzaki2ilham/repos?sort=updated&per_page=6"
        );
        const data = await response.json();
        
        // Filter agar fork tidak masuk dan petakan datanya
        const filteredRepos = data
          .filter(repo => !repo.fork)
          .map(repo => ({
            id: repo.id,
            title: repo.name,
            description: repo.description || "Tidak ada deskripsi untuk proyek ini.",
            tech: [repo.language || "Web"],
            link: repo.html_url
          }));

        setRepos(filteredRepos);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching repos:", error);
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  if (loading) return <div className="text-center py-20">Memuat Proyek...</div>;

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-4">Proyek GitHub Terbaru</h2>
        <div className="h-1 w-20 bg-blue-500 rounded"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {repos.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;