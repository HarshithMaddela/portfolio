import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import "./Contact.css";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormStatus("submitting");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setFormStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to send message.");
      setFormStatus("idle");
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="contact-info-title">
              Let's{" "}
              <span className="text-gradient">Build Something Amazing</span>
            </h2>

            <p className="contact-info-desc">
              I'm Harshith, a B.Tech student at NIT Warangal passionate about
              Full Stack Development, Machine Learning, Artificial Intelligence
              and building impactful software solutions.
              <br />
              <br />
              I'm always open to internships, collaborations, freelance
              opportunities and exciting technical discussions.
            </p>

            <div className="contact-details">
              <a
                href="mailto:harshithsai301@gmail.com"
                className="contact-item"
              >
                <FiMail className="contact-icon" />
                <span>harshithsai301@gmail.com</span>
              </a>

              <div className="contact-item">
                <FiMapPin className="contact-icon" />
                <span>NIT Warangal, Telangana, India</span>
              </div>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/HarshithMaddela"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />{" "}
              </a>

              <a
                href="https://www.linkedin.com/in/maddela-harshith-sai-krishna-243923315/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />{" "}
              </a>
            </div>
          </div>

          <motion.form
            className="contact-form glass-panel"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {formStatus === "success" ? (
              <div className="form-success">
                <h3>Thanks for reaching out! 🎉</h3>
                <p>
                  Your message has been sent successfully. I'll get back to you
                  as soon as possible.
                </p>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={formStatus === "submitting"}
                >
                  {formStatus === "submitting" ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message <FiSend />
                    </>
                  )}
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
