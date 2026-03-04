import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TeamProvider } from './context/TeamContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { PokemonDetailPage } from './pages/PokemonDetail';

export default function App() {
  return (
    <TeamProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
        </Routes>
      </BrowserRouter>
    </TeamProvider>
  );
}
