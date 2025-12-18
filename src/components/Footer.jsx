import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Section réseaux sociaux */}
        <div className="footer-section">
          <h3>Suivez-moi</h3>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="mailto:contact@example.com" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>

        {/* Section liens rapides */}
        <div className="footer-section">
          <h3>Liens rapides</h3>
          <ul className="footer-links">
            <li><a href="/home">Accueil</a></li>
            <li><a href="/projects">Projets</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Section contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📧 IHEB.khemirie@gmail.com</p>
          <p>📱 +216 58 407 459</p>
          <p>📍 Bizerte, Tunisia</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} Portfolio. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;