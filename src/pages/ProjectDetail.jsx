import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import '../styles/ProjectDetail.css';

const ProjectDetail = () => {
  // Récupération de l'ID depuis l'URL
  const { id } = useParams();
  const navigate = useNavigate();

  // Recherche du projet correspondant
  const project = projectsData.find(p => p.id === parseInt(id));

  // Redirection si le projet n'existe pas
  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Projet non trouvé</h2>
        <Link to="/projects" className="back-link">Retour aux projets</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      {/* Bouton retour */}
      <button onClick={() => navigate(-1)} className="back-button">
        ← Retour
      </button>

      {/* En-tête du projet */}
      <div className="project-detail-header">
        <div className="project-detail-info">
          <span className="project-category-badge">{project.category}</span>
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-date">📅 {new Date(project.date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      {/* Image principale */}
      <div className="project-detail-image">
        <img src={project.image} alt={project.title} />
      </div>

      {/* Contenu du projet */}
      <div className="project-detail-content">
        {/* Description complète */}
        <section className="project-section">
          <h2>Description</h2>
          <p>{project.fullDescription}</p>
        </section>

        {/* Technologies utilisées */}
        <section className="project-section">
          <h2>Technologies utilisées</h2>
          <div className="tech-tags">
            {project.technologies.map((tech, index) => (
              <span key={index} className="tech-tag">{tech}</span>
            ))}
          </div>
        </section>

        {/* Fonctionnalités principales */}
        <section className="project-section">
          <h2>Fonctionnalités principales</h2>
          <ul className="features-list">
            {project.features.map((feature, index) => (
              <li key={index}>✓ {feature}</li>
            ))}
          </ul>
        </section>

        {/* Liens du projet */}
        <section className="project-section">
          <h2>Liens</h2>
          <div className="project-links">
            <a 
              href={project.githubLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link github-link"
            >
              <i className="fab fa-github"></i> Voir sur GitHub
            </a>
            <a 
              href={project.liveLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="project-link live-link"
            >
              <i className="fas fa-external-link-alt"></i> Voir le site
            </a>
          </div>
        </section>
      </div>

      {/* Navigation vers d'autres projets */}
      <div className="other-projects">
        <h2>Autres projets</h2>
        <div className="other-projects-grid">
          {projectsData
            .filter(p => p.id !== project.id)
            .slice(0, 3)
            .map(p => (
              <Link key={p.id} to={`/project/${p.id}`} className="other-project-card">
                <img src={p.image} alt={p.title} />
                <h3>{p.title}</h3>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;