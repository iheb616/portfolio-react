import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/ProjectCard.css';

// Composant réutilisable pour afficher une carte de projet
const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      {/* Image du projet */}
      <div className="project-image">
        <img src={project.image} alt={project.title} />
        {/* Badge de catégorie */}
        <span className="project-category">{project.category}</span>
      </div>

      {/* Contenu de la carte */}
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.shortDescription}</p>
        
        {/* Liste des technologies utilisées */}
        <div className="project-technologies">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span key={index} className="tech-badge">{tech}</span>
          ))}
          {project.technologies.length > 3 && (
            <span className="tech-badge">+{project.technologies.length - 3}</span>
          )}
        </div>

        {/* Bouton pour voir les détails */}
        <Link to={`/project/${project.id}`} className="view-details-btn">
          Voir détails →
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;