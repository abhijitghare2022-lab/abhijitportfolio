import React from 'react';
import './Blog.css';

const blogs = [
  {
    id: 1,
    title: 'Building a MERN Stack Portfolio with Testimonials',
    summary: 'Learn how to build a complete MERN stack portfolio website featuring user and admin sides with integrated testimonials, highlighting client and mentor feedback for professional credibility.',
    date: 'September 5, 2025',
  },
  {
    id: 2,
    title: 'Leveraging Certifications and Internship Experiences',
    summary: 'Showcase certifications like the Full Stack Development Career Program and internship successes in web development. Learn to visually present certifications and include testimonial quotes from directors and CEOs.',
    date: 'August 20, 2025',
  },
  {
    id: 3,
    title: 'Participating in NASA International Space Apps Challenge',
    summary: 'Explore project approaches and creative problem solving from the NASA Space Apps Challenge, and how to use such recognitions to enhance your portfolio and professional image.',
    date: 'July 15, 2025',
  },
  {
    id: 4,
    title: 'Creating Animated Running Borders for Portfolio Blogs and Testimonials',
    summary: 'A technical guide to CSS animations that add dynamic glowing borders to blog cards and testimonials, creating a lively, engaging web portfolio.',
    date: 'September 8, 2025',
  },
  {
    id: 5,
    title: 'Crafting Professional Testimonials with CEO and Mentor Endorsements',
    summary: 'Learn how to transform certificates and mentorship feedback into persuasive testimonial content to build trust and professionalism in your portfolio.',
    date: 'September 1, 2025',
  },
];

const Blog = () => (
  <section className="blog-section">
    <h1>My Blog</h1>
    <div className="blog-grid">
      {blogs.map(({ id, title, summary, date }) => (
        <article key={id} className="blog-card">
          <h2 className="blog-title">{title}</h2>
          <p className="blog-summary">{summary}</p>
          <p className="blog-date">{date}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Blog;