import React from 'react';

// You can create a separate file for your project data and import it
const projectData = [
  {
    title: "Project One Title",
    description: "A brief description of the project, the technologies used, and your role.",
    liveLink: "#", // Link to the live deployed project
    repoLink: "#", // Link to the GitHub repository
  },
  {
    title: "Project Two Title",
    description: "A brief description of the project, the technologies used, and your role.",
    liveLink: "#",
    repoLink: "#",
  },
  {
    title: "Project Three Title",
    description: "A brief description of the project, the technologies used, and your role.",
    liveLink: "#",
    repoLink: "#",
  }
];


const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-links">
              {/* <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Live Demo</a> */}
              {/* <a href={project.repoLink} target="_blank" rel="noopener noreferrer">GitHub Repo</a> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;