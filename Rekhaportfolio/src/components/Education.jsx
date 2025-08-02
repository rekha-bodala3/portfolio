import React from "react";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="education-section">
      <h2 className="section-title">🎓 Education</h2>
      <div className="education-container">

        <div className="education-card">
          <h3 className="text-white">B.Tech in Computer Science</h3>
          <p className="text-white"><strong>Sir C.V.Raman Institute of Technology and Sciences</strong> | 2021 – 2025</p>
          <span className="text-white">Tadipatri</span>
          <p className="text-white">Percentage: 78%</p>
        </div>

        <div className="education-card text-white">
          <h3 className="text-white">Intermediate (MPC)</h3>
          <p className="text-white"><strong>Sir C.V.Raman College</strong> | 2019 – 2021</p>
          <span className="text-white">Tadipatri</span>
          <p className="text-white">Percentage: 76%</p>
        </div>

        <div className="education-card">
          <h3 className="text-white">Secondary School (SSC)</h3>
          <p className="text-white"><strong>Z.P.High School</strong> | 2018 – 2019</p>
          <span className="text-white">Sanagala Guduru</span>
          <p className="text-white">CGPA: 9.8 / 10</p>
        </div>

      </div>
    </section>
  );
}
