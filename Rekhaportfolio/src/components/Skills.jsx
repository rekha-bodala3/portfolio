import React from "react";
import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaDatabase,
  FaGithub,
  FaTools,
} from "react-icons/fa";

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2>My Skills</h2>
      <p className="skills-subtitle text-white">
        A quick overview of my technical expertise
      </p>

      <div className="skills-grid">
      
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            <li><FaHtml5 className="icon" /> HTML</li>
            <li><FaCss3Alt className="icon" /> CSS</li>
            <li><FaJs className="icon" /> JavaScript</li>
            <li><FaReact className="icon" /> React.js</li>
          </ul>
        </div>

    
        <div className="skill-card">
          <h3>Backend</h3>
          <ul>
            <li><FaJava className="icon" /> Java</li>
            <li><FaDatabase className="icon" /> SQL</li>
          </ul>
        </div>

      
        <div className="skill-card">
          <h3>Tools & Platforms</h3>
          <ul>
           
            <li><FaGithub className="icon" /> GitHub</li>
            <li><FaTools className="icon" /> VS Code</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
