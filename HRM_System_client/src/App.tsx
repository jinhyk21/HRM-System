import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRouter from './app/router';
import useAuthStore from './app/store';
import './App.css';
import { initializeSampleData } from './services/sampleDataService';

function App() {
  const { checkAuthStatus } = useAuthStore();

  useEffect(() => {
    checkAuthStatus();
    initializeSampleData(); // Initialize sample data on app start
  }, [checkAuthStatus]);

  return (
    <Router>
      <AppRouter />
    </Router>
  );
}

export default App