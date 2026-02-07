import React from 'react'
import './App.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <nav className="navbar">
          <h1 className="logo">Portfolio</h1>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <h1>Hi, I'm a Developer</h1>
            <p>Creating beautiful web experiences</p>
            <button className="cta-button">View My Work</button>
          </div>
        </section>

        <section id="about" className="about">
          <h2>About Me</h2>
          <p>I'm a passionate developer with experience in React, JavaScript, and modern web technologies.</p>
        </section>

        <section id="projects" className="projects">
          <h2>Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Project 1</h3>
              <p>Description of your project</p>
            </div>
            <div className="project-card">
              <h3>Project 2</h3>
              <p>Description of your project</p>
            </div>
            <div className="project-card">
              <h3>Project 3</h3>
              <p>Description of your project</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <p>Get in touch with me</p>
          <a href="mailto:your-email@example.com" className="contact-button">Send Email</a>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Your Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
