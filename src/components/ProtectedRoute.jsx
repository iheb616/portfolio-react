import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Composant pour protéger les routes nécessitant une authentification
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();

  // Si l'utilisateur n'est pas connecté, redirection vers login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Si connecté, affichage du composant enfant
  return children;
};

export default ProtectedRoute;