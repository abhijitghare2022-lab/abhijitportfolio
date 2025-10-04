import React from 'react';
import './About.css'; // Assume styling in this file
import profilePic from '../assets/abhijit.jpg'; // Use your own photo

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Profile Photo */}
        <div className="about-photo">
          <img src={profilePic} alt="Abhijit Ghare" />
        </div>

        {/* About Info */}
        <div className="about-content">
          <h1>About Me</h1>
         <p>
  Hello! I’m <strong>Abhijit Ghare</strong>, a computer engineer and passionate full stack web developer with a strong focus on the MERN stack (MongoDB, Express.js, React, Node.js).  
  I specialize in building scalable, efficient, and user-friendly web applications, leveraging cutting-edge technologies such as AI integration with ChatGPT and learning platforms like Testbook by Skill Academy to continuously improve my skills.  
  My experience includes designing robust backend architectures, creating dynamic frontends, and implementing secure, high-performance APIs.  
  I actively participate in competitive hackathons and challenges, including the prestigious NASA Hackathon, where I refined my problem-solving and teamwork abilities.  
  Beyond coding, I am interested in software testing, quality assurance, and exploring innovative solutions in AI-powered cybersecurity.  
  I am excited to collaborate on projects that drive real impact and innovation.
</p>


          <h2 id='Top'>  Technical Skills</h2>
          <ul className="skills-list">
            <li>MERN Stack: MongoDB, Express, React, Node.js</li>
            <li>JavaScript (ES6+)</li>
            <li>RESTful APIs & GraphQL</li>
            <li>Version Control: Git, GitHub</li>
            <li>Database Management & Security</li>
            <li>Testing & Debugging</li>
            <li>Software Development Life Cycle (SDLC)</li>
            <li>Basic knowledge of Machine Learning & Cybersecurity</li>
          </ul>

          <h2>Professional Experience</h2>
          <ul className="experience-list">
    
            <li>
              <strong>Freelance Full-Stack Developer</strong> (2023-Present)
              <ul>
                <li>Built custom responsive web applications using MERN stack.</li>
                <li>Implemented backend REST APIs and frontend React components.</li>
                <li>Optimized application performance and ensured cross-browser compatibility.</li>
              </ul>
            </li>
          </ul>

          <h2>Education</h2>
          <ul className="education-list">
            <li>
              <strong>Bachelor of Engineering in Computer Science</strong>, SPPU University (2023-2026)
            </li>
          </ul>

          <h2>Let's Connect!</h2>
          <p>If you'd like to discuss projects, collaborations, or just say hello, feel free to get in touch:</p>
          <a href="/contact" className="btn-contact">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default About;