import React from "react";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Skills from './Skills';
import Education from "./Education";
import rekhaa from'./../Assests/rekhaa.jpg';
import {Link} from 'react-router-dom'
import "./Home.css";
export default function Home() {
  return (
    <>
      <section id="home" className="section fade-in home-section">
        <div className="home-container">
                    <div className="home-image">
                 <img src={rekhaa} alt="" className="home-img"/>
            
          </div>
          <div className="home-text">
            <h1 className="text-white">Hi, I'm <span className="blue-text">Rekha</span></h1>
            <h2 className="text-white">Full Stack Developer</h2>
            <h4 className="text-white">I create responsive web applications using Java, JavaScript, React.js and more.</h4>
          <div className="cta-buttons">
  <Link to="/contact" className="contact-button">Contact Me</Link>
  <Link to="/projects" className="viewmyprojects-button">View My Projects</Link>
</div>

            

          </div>


        </div>
      </section>

      <section id="about" className="section fade-in">
        <About />
      </section>
                    <section id="education" className="section fade-in">
        <Education />
        </section>
          
            <section id="skills" className="section fade-in">
        <Skills />
      </section>

      <section id="projects" className="section fade-in">
        <Projects />
      </section>

      <section id="contact" className="section fade-in">
        <Contact />
        </section>


    </>
  );
}