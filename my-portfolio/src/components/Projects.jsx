import React from 'react';

const projectData = [
  {
    title: "Travel Freaks",
    description: "A full stack blogging and travel planning website. Implemented user authentication, CRUD operations, and responsive UI.",
    // liveLink: "#",
    // repoLink: "#",
    techStack: ["Spring Boot", "React.js", "Maven"]
  },
  {
    title: "Algorithm Visualizer",
    description: "Interactive algorithm visualizations (sorting, graphs). Built an educational tool for algorithm demonstrations.",
    // liveLink: "#",
    // repoLink: "#",
    techStack: ["HTML", "CSS", "JavaScript", "React.js"]
  },
  {
    title: "Book Recommendation System",
    description: "ML-based personalized book recommendations. Used cosine similarity for recommendation logic. Integrated with Flask frontend and styled with HTML, CSS, React.",
    // liveLink: "#",
    // repoLink: "#",
    techStack: ["Python", "Flask", "ML Algorithms", "HTML", "CSS", "React.js"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectData.map((project, idx) => (
          <div className="project-card" key={idx}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div style={{fontSize: '0.95rem', color: '#b2ebf2', marginBottom: '0.5rem'}}>
              <strong>Tech Stack:</strong> {project.techStack.join(', ')}
            </div>
            <div className="project-links">
              {/* <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Live Demo</a> */}
              {/* <a href={project.repoLink} target="_blank" rel="noopener noreferrer">GitHub</a> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
