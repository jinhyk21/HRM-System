import { BrowserRouter as Router } from 'react-router-dom';
import AppProviders from './app/providers';
import './App.css';

function App() {
  return (
    <Router>
      <AppProviders />
    </Router>
  );
}

export default App;
