import React, { createContext, useState, useContext } from 'react';

// Création du contexte d'authentification
const AuthContext = createContext();

// Hook personnalisé pour utiliser le contexte d'authentification
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // État pour gérer si l'utilisateur est connecté
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // État pour stocker les informations de l'utilisateur
  const [user, setUser] = useState(null);

  // Fonction de connexion
  const login = (email, password) => {
    // Authentification simple (à remplacer par une vraie API)
    if (email && password) {
      setIsLoggedIn(true);
      setUser({ email, name: email.split('@')[0] });
      return true;
    }
    return false;
  };

  // Fonction de déconnexion
  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  // Valeur fournie à tous les composants enfants
  const value = {
    isLoggedIn,
    user,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};