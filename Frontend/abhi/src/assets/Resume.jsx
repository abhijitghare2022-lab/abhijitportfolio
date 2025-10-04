import React from 'react';
import './Resume.css';

// Update with your actual PDF resume file path
const resumePdfUrl = 'https://drive.google.com/file/d/1paTphLTXJ8f16N573TrAWCjnqUZdIQUx/view?usp=sharing';

const Resume = () => {
  return (
    <section className="resume-section">
       <div className="resume-header">
        <h1>Abhijit Ghare</h1>
        <a
          href={resumePdfUrl}
          download
          className="download-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Resume
        </a>
      </div>

      <p className="contact-info">
        <span className="contact-item">📞 <a href="tel:+917875943441">+917875943441</a></span>
        <span className="divider">|</span>
        <span className="contact-item">✉️ <a href="mailto:abhijitghare2022@gmail.com">abhijitghare2022@gmail.com</a></span>
        <span className="divider">|</span>
        <span className="contact-item">
          🔗 <a href="https://www.linkedin.com/in/abhijit-ghare-3b1947296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
        <span className="divider">|</span>
        <span className="contact-item">
          💻 <a href="https://github.com/ABHIJITGHARE" target="_blank" rel="noopener noreferrer">GitHub</a>
        </span>
        <span className="divider">|</span>
        <span className="contact-item">📍 Maharashtra</span>
      </p>

      <section className="objective">
        <h2>Career Objective</h2>
        <p>
          Aspiring Full Stack Developer with a strong foundation in the MERN stack and hands-on project experience. Passionate about building scalable, user-friendly web applications and eager to contribute to innovative development teams.
        </p>
      </section>

      <section className="education">
        <h2>Education</h2>
        <ul>
          <li>
            <strong>Savitribai Phule Pune University</strong> — Bachelor of Engineering (Computer Engineering), 2023-2026<br />
            CGPA: 8.98 (TE)
          </li>
          <li>Savitribai Phule Pune University — Class 12, 2020, 65%</li>
          <li>Savitribai Phule Pune University — Class 10, 2022, 84.20%</li>
        </ul>
      </section>

      <section className="technical-skills">
        <h2>Technical Skills</h2>
        <ul>
          <li><strong>Frontend:</strong> HTML, CSS, Bootstrap, JavaScript, React.js</li>
          <li><strong>Backend:</strong> Node.js, Express.js</li>
          <li><strong>Database:</strong> MongoDB</li>
          <li><strong>Tools & Others:</strong> Git/GitHub, REST API, Responsive Design, Deployment, JWT Authentication</li>
        </ul>
      </section>

      <section className="projects">
        <h2>Projects</h2>
        <ul>
          <li><strong>Portfolio Website</strong> — Developed a personal portfolio website using React, Node.js, Express, and MongoDB to showcase skills and projects.</li>
          <li><strong>Quiz Application</strong> — Built an interactive web-based quiz app using HTML, CSS, and JavaScript with dynamic scoring and responsive design.</li>
          <li><strong>LinkedIn Page Clone</strong> — Designed a responsive static LinkedIn clone using HTML and CSS.</li>
          <li><strong>Imagine Our Earth Connected</strong> — Created a concept-based project using HTML, CSS, and JavaScript demonstrating interactive design.</li>
        </ul>
      </section>

      <section className="achievements">
        <h2>Achievements & Certifications</h2>
        <ul>
          <li>Full Stack Development Career Program – Skill Academy by Testbook (Ongoing)</li>
          <li>Internship – Full Stack Development Career Program (Skill Academy, with ChatGPT included)</li>
          <li>Internship – All India Technoskill Organisation, Maharashtra State Board, Mumbai (Recognized by Govt. of India, NLCS)</li>
          <li>Participation in NASA International Space Apps Challenge 2024</li>
          <li>Certified in React.js, JavaScript, MongoDB, and Node.js by Skill Academy</li>
        </ul>
      </section>
    </section>
  );
};

export default Resume;
