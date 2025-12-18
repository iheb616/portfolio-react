import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projectsData, categories } from '../data/projectsData';
import '../styles/Projects.css';

const Projects = () => {
  // État pour gérer la catégorie sélectionnée
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  // État pour gérer le terme de recherche
  const [searchTerm, setSearchTerm] = useState('');

  // Filtrage des projets selon la catégorie et le terme de recherche
  const filteredProjects = projectsData.filter(project => {
    const matchesCategory = selectedCategory === 'Tous' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="projects-page">
      {/* En-tête de la page */}
      <div className="projects-header">
        <h1 className="page-title">Mes Projets</h1>
        <p className="page-subtitle">
          Découvrez une sélection de mes réalisations récentes
        </p>
      </div>

      {/* Barre de filtres et recherche */}
      <div className="projects-controls">
        {/* Barre de recherche */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        {/* Filtres de catégories */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Affichage du nombre de résultats */}
      <div className="results-count">
        {filteredProjects.length} projet{filteredProjects.length > 1 ? 's' : ''} trouvé{filteredProjects.length > 1 ? 's' : ''}
      </div>

      {/* Grille de projets */}
      <div className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          // Message si aucun projet trouvé
          <div className="no-results">
            <p>Aucun projet trouvé pour "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;