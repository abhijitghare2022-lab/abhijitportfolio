import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './assets/Home.jsx';
import About from './assets/About.jsx';
import Projects from './assets/Projects.jsx';
import Contact from './assets/Contact.jsx';
import Resume from './assets/Resume.jsx';
import Navbar from './assets/Navbar.jsx';
import Testimonials from './assets/testimonials.jsx';
import Blog from './assets/Blog.jsx';
import Footer from './assets/Footer.jsx';
import { Element } from 'react-scroll';
import "./App.css";



// All-in-one scrollable page
function FullPage() {
return (
<>

<Navbar />
<Element name="home"><Home /></Element>
<Element name="about"><About /></Element>
<Element name="projects"><Projects /></Element>
<Element name="testimonials"><Testimonials /></Element>
<Element name="blog"><Blog /></Element>
<Element name="contact"><Contact /></Element>
<Element name="resume"><Resume /></Element>
<Element name="resume"><Footer /></Element>
</>
);
}

function App() {
return (
<Router>
<Routes>
<Route path="/" element={<FullPage />} />
<Route path="/about" element={<><Navbar /><About /></>} />
<Route path="/projects" element={<><Navbar /><Projects /></>} />
<Route path="/contact" element={<><Navbar /><Contact /></>} />
<Route path="/resume" element={<><Navbar /><Resume /></>} />
<Route path="/testimonials" element={<><Navbar /><Testimonials /></>} />
<Route path="/blog" element={<><Navbar /><Blog /></>} />
</Routes>
</Router>
);
}

export default App;