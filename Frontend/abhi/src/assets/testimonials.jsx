import React from 'react';
import './Testimonials.css';
import ceoPhoto from './image1.png';
import nlcsLogo from './image2.png';
import nasaLogo from './image.png';

const testimonials = [
  {
  id: 1,
  name: 'Praveen Agrawal',
  role: 'CEO, Testbook',
  photo: ceoPhoto,  // Replace with CEO photo or logo if available
  feedback: `I have had the pleasure of following Ghare Abhijit's dedicated journey in full stack development.  
  His passion for learning, skill in MERN stack technologies, and proactive participation in projects and hackathons reflect a true professional spirit.  
  I am confident that his commitment and growth mindset will lead to continued success in his software development career.`,
}

,
  {
  id: 2,
  name: 'Pavan',
  role: 'Director, Next Level Computech Solutions (NLCS)',
  photo: nlcsLogo,  // Use NLCS logo or a professional icon
  feedback: `During Abhijit Ghare's internship at NLCS, he demonstrated strong capabilities in web development and consistently delivered high-quality results. His problem-solving skills, adaptability, and enthusiasm for learning new technologies made him stand out as an intern. We are confident in his potential for a successful career in the software industry.`,
}
,
{
  id: 3,
  name: 'Dr. Keith Gaddis',
  role: 'Program Scientist, NASA International Space Apps Challenge',
  photo: nasaLogo,  // Use the NASA logo or Space Apps Challenge logo
  feedback: `Abhijit Ghare demonstrated outstanding participation and problem-solving skills during the NASA International Space Apps Challenge 2024. His efforts and creativity in addressing real-world challenges we face on Earth and in space were truly commendable.`,
}

];

const Testimonials = () => (
  <section className="testimonials-section">
    <h1>Testimonials</h1>
    <div className="testimonials-grid">
      {testimonials.map(({ id, name, role, photo, feedback }) => (
        <article key={id} className="testimonial-card">
          <img src={photo} alt={`${name} photo`} className="testimonial-photo" />
          <p className="testimonial-feedback">"{feedback}"</p>
          <p className="testimonial-name">{name}</p>
          <p className="testimonial-role">{role}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Testimonials;
