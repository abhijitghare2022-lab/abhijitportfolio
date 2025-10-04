import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [focused, setFocused] = useState({ name: false, email: false, message: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (e) => {
    setFocused({ ...focused, [e.target.name]: true });
  };

  const handleBlur = (e) => {
    if (!formData[e.target.name]) {
      setFocused({ ...focused, [e.target.name]: false });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
      setFocused({ name: false, email: false, message: false });
    } catch (error) {
      setStatus('Error sending message!');
    }
  };

  return (
    <section className="contact-section fade-in">
      <h2>Contact Me</h2>

      <div className="contact-info">
        <div className="info-item">
          <strong>Email:</strong>
          <a href="abhijitghare2022@gmail.com">abhijitghare2022@gmail.com</a>
        </div>
        <div className="info-item">
          <strong>Phone:</strong>
          <a href="tel:+919876543210">+9178759 43441</a>
        </div>
        <div className="info-item">
          <strong>LinkedIn:</strong>
          <a href="https://www.linkedin.com/in/abhijit-ghare-3b1947296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/your-linkedin-abhijitghare
          </a>
        </div>
        <div className="info-item">
          <strong>GitHub:</strong>
          <a href="https://github.com/ABHIJITGHARE" target="_blank" rel="noopener noreferrer">
            github.com/your-github-abhijitghare
          </a>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className={`form-group ${focused.name || formData.name ? 'focused' : ''}`}>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=" "
            required
          />
          <label>Name</label>
        </div>
        <div className={`form-group ${focused.email || formData.email ? 'focused' : ''}`}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=" "
            required
          />
          <label>Email</label>
        </div>
        <div className={`form-group ${focused.message || formData.message ? 'focused' : ''}`}>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder=" "
            required
          />
          <label>Message</label>
        </div>
        <button type="submit">Send</button>
      </form>
      {status && <p className="status-message">{status}</p>}
    </section>
  );
};

export default Contact;