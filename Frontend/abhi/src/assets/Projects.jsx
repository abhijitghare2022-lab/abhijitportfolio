import React from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'Developed a personal portfolio website using React, Node.js, Express, and MongoDB to showcase skills and projects.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    demoLink: 'https://your-demo-url.com',  // Replace with your actual demo URL
    repoLink: 'https://github.com/yourusername/portfolio-website', // Replace with your repo URL
  },
  {
    id: 2,
    title: 'Quiz Application',
    description: 'Built an interactive web-based quiz app using HTML, CSS, and JavaScript with dynamic scoring and responsive design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demoLink: 'https://your-demo-url.com/quiz',
    repoLink: 'https://github.com/yourusername/quiz-application',
  },
  {
    id: 3,
    title: 'LinkedIn Page Clone',
    description: 'Designed a responsive static LinkedIn clone using HTML and CSS.',
    technologies: ['HTML', 'CSS'],
    demoLink: 'https://your-demo-url.com/linkedin-clone',
    repoLink: 'https://github.com/yourusername/linkedin-clone',
  },
  {
    id: 4,
    title: 'Imagine Our Earth Connected',
    description: 'Created a concept-based project using HTML, CSS, and JavaScript demonstrating interactive design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    demoLink: 'https://your-demo-url.com/earth-connected',
    repoLink: 'https://github.com/yourusername/earth-connected',
  },
];

const Projects = () => (
  <section className="projects-section">
    <h1>My Projects</h1>
    <div className="projects-grid">
      {projects.map(({ id, title, description, technologies, demoLink, repoLink }) => (
        <article key={id} className="project-card">
          <h2>{title}</h2>
          <p>{description}</p>
          <p className="tech-list">
            <strong>Technologies used:</strong> {technologies.join(', ')}
          </p>
          <div className="project-buttons">
            {demoLink && (
              <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn-demo">
                Live Demo
              </a>
            )}
            {repoLink && (
              <a href={repoLink} target="_blank" rel="noopener noreferrer" className="btn-repo">
                Source Code
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
