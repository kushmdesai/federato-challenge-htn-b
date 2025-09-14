// Home.jsx
import React from "react";
import "./Home.css"; // We'll style it here

function Home() {
  return (
    <div className="landing-container">
      <nav className="navbar">
        <div className="logo">Federato</div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="/underwrite">Underwrite</a>
          <a href="https://federato.ai">Official Website</a>
        </div>
      </nav>

      <section className="hero">
        <h1>AI-Powered Insurance Underwriting</h1>
        <p>Streamline your underwriting process with the power of AI and automation.</p>
        <a href="/underwrite" className="cta-button">Get Started</a>
      </section>

      <section id="features" className="features">
        <h2>Features</h2>
        <div className="feature-cards">
          <div className="card">
            <h3>Automated Risk Assessment</h3>
            <p>Analyze applications faster and more accurately.</p>
          </div>
          <div className="card">
            <h3>Real-Time Insights</h3>
            <p>Get actionable insights immediately.</p>
          </div>
          <div className="card">
            <h3>Seamless Integration</h3>
            <p>Works with your existing workflow without extra setup.</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <p>© 2025 Federato Clone. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
