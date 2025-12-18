import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    // AuthProvider fournit le contexte d'authentification à toute l'application
    <AuthProvider>
      {/* ThemeProvider gère le mode clair/sombre */}
      <ThemeProvider>
        <Router>
          <div className="app">
            {/* Navbar affiché sur toutes les pages */}
            <Navbar />
            
            {/* Conteneur principal pour les pages */}
            <main className="main-content">
              <Routes>
                {/* Route publique pour la connexion */}
                <Route path="/login" element={<Login />} />
                
                {/* Routes protégées - nécessitent une authentification */}
                <Route path="/home" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } />
                
                <Route path="/projects" element={
                  <ProtectedRoute>
                    <Projects />
                  </ProtectedRoute>
                } />
                
                {/* Route dynamique avec paramètre :id */}
                <Route path="/project/:id" element={
                  <ProtectedRoute>
                    <ProjectDetail />
                  </ProtectedRoute>
                } />
                
                <Route path="/contact" element={
                  <ProtectedRoute>
                    <Contact />
                  </ProtectedRoute>
                } />
                
                {/* Redirection par défaut vers login */}
                <Route path="/" element={<Navigate to="/login" />} />
              </Routes>
            </main>
            
            {/* Footer affiché sur toutes les pages */}
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;