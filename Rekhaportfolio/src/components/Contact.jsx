import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPaperPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./Contact.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="main-contact-section" id="contact">
      {/* LEFT: Contact Info */}
      <section className="left-contact-section">
        <div className="contact-info-box">
          <h2 className="text-white">📞 Contact Info</h2>
          <p className="text-white"><FaUser /> Bodala Rekha</p>
          <p className="text-white"><FaEnvelope /> bodalarekhareddy10@gmail.com</p>
          <p className="text-white"><FaPhoneAlt /> +91-9014201723</p>
          <p className="text-white"><FaMapMarkerAlt /> Bengaluru, India</p>
        </div>
      </section>

      {/* RIGHT: Contact Form */}
      <section className="right-contact-section">
        <div className="contact-form-box">
          <h2 className="text-white"><FaPaperPlane /> Contact Me</h2>
          {submitted && <p className="success-msg">✅ Your message has been sent!</p>}

          <form onSubmit={handleSubmit}>
            <div className="input-icon">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-icon">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
            ></textarea>

            <button type="submit" className="btn btn blue">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}
