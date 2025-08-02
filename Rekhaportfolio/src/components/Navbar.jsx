import { useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaUser, FaCode, FaProjectDiagram, FaEnvelope,FaGraduationCap  } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId) => {
    if (location.pathname === "/") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 300);
    }
  };

  return (
    <nav className="navbar-custom">
      <h1 className="logo">MyPortfolio</h1>
      <ul className="nav-links">
        <li><button onClick={() => handleNavClick("home")}><FaHome /> Home</button></li>
        <li><button onClick={() => handleNavClick("about")}><FaUser /> About</button></li>
        <li><button onClick={() => handleNavClick("education")}><FaGraduationCap />Education</button> </li>

        <li><button onClick={() => handleNavClick("skills")}><FaCode /> Skills</button></li>
        <li><button onClick={() => handleNavClick("projects")}><FaProjectDiagram /> Projects</button></li>

                <li><button onClick={() => handleNavClick("contact")}><FaEnvelope/> Contact</button></li>
        
       
        

      </ul>
    </nav>
  );
}

export default Navbar;
