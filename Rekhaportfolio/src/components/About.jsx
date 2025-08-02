import React from "react";
import "./About.css";
import rekhaa from'./../Assests/rekhaa.jpg';
import { FaDownload } from "react-icons/fa";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Profile Image */}
        <div className="about-image-wrapper">
                          <img src={rekhaa} alt="" className="about-img"/>
                     
        </div>

        {/* About Content */}
        <div className="about-content">
<h2>About Me</h2>
<p classname="text-white">
  Hello! I'm <strong>Rekha </strong>, an enthusiastic and detail-oriented full-stack developer with a strong passion for building modern, responsive, and efficient web applications.
</p>
<p>
  I specialize in both <strong>frontend</strong> and <strong>backend</strong> development. On the frontend, 
  I love creating clean, user-friendly interfaces using <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, and <strong>React.js</strong>. On the backend, I’m confident working with <strong>Java</strong> and <strong>SQL</strong> to develop robust and scalable systems.
</p>
<p>
  I enjoy solving real-world problems through clean, efficient code and continuously learning new technologies. I'm currently looking for opportunities to grow and contribute as a full-stack developer.
</p>
           <a href="/Rekha_Reddy_Resume.pdf" download className="download-button">
            <FaDownload /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
