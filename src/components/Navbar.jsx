import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { isLoggedIn, logout, user } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  // État pour gérer le menu mobile
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fonction de déconnexion
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Fonction pour fermer le menu mobile
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Vérifier si un lien est actif
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Nom du portfolio */}
        <Link to="/home" className="navbar-logo" onClick={closeMobileMenu}>
          <span className="logo-icon">{'<'}</span>
          Portfolio
          <span className="logo-icon">{'/>'}</span>
        </Link>

        {/* Menu de navigation */}
        {isLoggedIn && (
          <>
            {/* Bouton hamburger pour mobile */}
            <div 
              className={`menu-icon ${isMobileMenuOpen ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

            {/* Liste des liens de navigation */}
            <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
              <li className="nav-item">
                <Link 
                  to="/home" 
                  className={`nav-link ${isActive('/home') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Accueil
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to="/projects" 
                  className={`nav-link ${isActive('/projects') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Projets
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  to="/contact" 
                  className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Contact
                </Link>
              </li>
              
              {/* Bouton toggle dark mode */}
              <li className="nav-item">
                <button 
                  className="theme-toggle"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? '☀️' : '🌙'}
                </button>
              </li>

              {/* Affichage du nom d'utilisateur et bouton déconnexion */}
              <li className="nav-item">
                <span className="user-name">👤 {user?.name}</span>
              </li>
              <li className="nav-item">
                <button 
                  className="logout-btn" 
                  onClick={handleLogout}
                >
                  Déconnexion
                </button>
              </li>
            </ul>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;