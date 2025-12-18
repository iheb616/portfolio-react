import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  // État pour gérer les champs du formulaire
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // État pour gérer les messages de succès/erreur
  const [submitStatus, setSubmitStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fonction pour gérer les changements dans les champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulation d'envoi (à remplacer par un vrai appel API)
    setTimeout(() => {
      console.log('Message envoyé:', formData);
      setSubmitStatus({
        type: 'success',
        message: 'Votre message a été envoyé avec succès! Je vous répondrai bientôt.'
      });
      
      // Réinitialisation du formulaire
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      setIsSubmitting(false);

      // Effacer le message après 5 secondes
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page">
      {/* En-tête */}
      <div className="contact-header">
        <h1 className="page-title">Contactez-moi</h1>
        <p className="page-subtitle">
          Une question ? Un projet ? N'hésitez pas à me contacter
        </p>
      </div>

      <div className="contact-container">
        {/* Informations de contact */}
        <div className="contact-info">
          <h2>Informations de contact</h2>
          
          <div className="info-item">
            <div className="info-icon">📧</div>
            <div className="info-content">
              <h3>Email</h3>
              <p>IHEB.khemirie@gmail.com</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">📱</div>
            <div className="info-content">
              <h3>Téléphone</h3>
              <p>+216 58 407 459</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">📍</div>
            <div className="info-content">
              <h3>Localisation</h3>
              <p>Bizerte, Tunisia</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">🕐</div>
            <div className="info-content">
              <h3>Disponibilité</h3>
              <p>Lundi - Vendredi, 9h - 18h</p>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="social-links-contact">
            <h3>Suivez-moi</h3>
            <div className="social-icons">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Formulaire de contact */}
        <div className="contact-form-container">
          <h2>Envoyez-moi un message</h2>
          
          {/* Message de statut */}
          {submitStatus && (
            <div className={`status-message ${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            {/* Champ Nom */}
            <div className="form-group">
              <label htmlFor="name">Nom complet *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Votre nom"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Champ Email */}
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="votre@email.com"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Champ Sujet */}
            <div className="form-group">
              <label htmlFor="subject">Sujet *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Objet de votre message"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Champ Message */}
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Votre message..."
                rows="6"
                required
                disabled={isSubmitting}
              ></textarea>
            </div>

            {/* Bouton d'envoi */}
            <button 
              type="submit" 
              className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;