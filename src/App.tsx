import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {ComingSoonPage} from './pages/ComingSoonPage';
import {HomePage} from './pages/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
