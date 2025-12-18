import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const { user } = useAuth();

  // Compétences à afficher
  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'CSS/SASS', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'MongoDB', level: 70 },
    { name: 'Git', level: 85 }
  ];

  return (
    <div className="home-page">
      {/* Section Hero */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Bonjour, je suis <span className="highlight">{user?.name || 'Développeur'}</span>
            </h1>
            <h2 className="hero-subtitle">Développeur Full Stack passionné</h2>
            <p className="hero-description">
              Je crée des applications web modernes et performantes avec React, 
              Node.js et les dernières technologies. Passionné par le code propre 
              et l'expérience utilisateur.
            </p>
            
            {/* Boutons d'action */}
            <div className="hero-buttons">
              <Link to="/projects" className="btn btn-primary">
                Voir mes projets
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Me contacter
              </Link>
            </div>
          </div>

          {/* Photo de profil */}
          <div className="hero-image">
            <div className="profile-image">
              <img src="/images/profile.jpg" alt="Profile" />
            </div>
          </div>
        </div>
      </section>

      {/* Section À propos */}
      <section className="about-section">
        <h2 className="section-title">À propos de moi</h2>
        <div className="about-content">
          <p>
            Développeur web avec plusieurs années d'expérience dans la création 
            d'applications web modernes. Je suis spécialisé dans le développement 
            front-end avec React et le développement back-end avec Node.js.
          </p>
          <p>
            Mon objectif est de créer des expériences utilisateur exceptionnelles 
            tout en maintenant un code propre, maintenable et performant.
          </p>
        </div>
      </section>

      {/* Section Compétences */}
      <section className="skills-section">
        <h2 className="section-title">Mes compétences</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              {/* Barre de progression */}
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Statistiques */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <h3 className="stat-number">3+</h3>
            <p className="stat-label">Années d'expérience</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Projets réalisés</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">30+</h3>
            <p className="stat-label">Clients satisfaits</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">100%</h3>
            <p className="stat-label">Engagement</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;