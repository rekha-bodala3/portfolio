import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "To-Do List App",
    description: "A simple task manager app using React and localStorage.",
    technologies: ["React.js","HTML", "CSS","Local Storage"],
    github: "https://github.com/your-username/todo-app",
    image: "https://via.placeholder.com/300x200"
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with React.",
    technologies: ["React.js", "HTML","CSS","JavaScript"],
    github: "https://github.com/your-username/portfolio",
    image: "https://via.placeholder.com/300x200"
  }
];

export default function Projects() {
  return (
    <div className="projects-section" id="projects">
      <h2>🚀 My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>
                <strong>Tech:</strong> {project.technologies.join(", ")}
              </p>
              <a href={project.github} target="_blank" rel="noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
