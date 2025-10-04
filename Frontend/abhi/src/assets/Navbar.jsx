import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import profilePic from './abhijit.jpg'; // Adjust path if needed

const NavBar = () => {
  const [showModal, setShowModal] = useState(false);

  const activeStyle = {
    fontWeight: 'bold',
    color: 'blue',
  };

  return (
    <>
      <nav
        style={{
          padding: '1em',
          borderBottom: '1px solid #ccc',
          display: 'flex',
          alignItems: 'center',
          background: '#fff',
        }}
      >
        {/* Profile image with click handler to open modal */}
        <img
          src={profilePic}
          alt="Profile"
          className="profile-avatar"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginRight: '1.2em',
            cursor: 'pointer',
          }}
          onClick={() => setShowModal(true)}
        />
        <div style={{ flex: 1 }}>
          <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : undefined)} end>
            Home
          </NavLink>{' '}
          |{' '}
          <NavLink to="/about" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            About
          </NavLink>{' '}
          |{' '}
          <NavLink to="/projects" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            Projects
          </NavLink>{' '}
          |{' '}
          <NavLink to="/blog" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            Blog
          </NavLink>{' '}
          |{' '}
          <NavLink to="/testimonials" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            Testimonials
          </NavLink>{' '}
          |{' '}
          <NavLink to="/contact" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            Contact
          </NavLink>{' '}
          |{' '}
          <NavLink to="/resume" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
            Resume
          </NavLink>
        </div>
      </nav>

      {/* Modal for zoomed profile picture */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.65)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 2000,
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              borderRadius: '15px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.27)',
              backgroundColor: 'transparent',
              padding: 0,
            }}
          >
            <img
              src={profilePic}
              alt="Profile Large"
              style={{
                width: '320px',
                height: '320px',
                objectFit: 'cover',
                borderRadius: '50%',
                border: '6px solid #fff',
                boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;
