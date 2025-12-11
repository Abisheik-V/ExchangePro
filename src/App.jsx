import { HashRouter, Routes, Route } from 'react-router-dom';
import Rates from './components/Rates';
import Index from './components/Index';
import Confirmation from './components/Confirmation';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import Faq from './components/Faq';
import Terms from './components/Terms';
import './assets/style/style.css';
import './App.css'; // Creating/keeping if needed, but style.css is main

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/rates" element={<Rates />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/terms" element={<Terms />} />
        {/* Add more routes here as needed, e.g., /rates, /about */}
      </Routes>
    </HashRouter>
  );
}

export default App;
