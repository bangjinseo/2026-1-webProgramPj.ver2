import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import BangPage from './pages/BangPage.jsx';
import JinPage from './pages/JinPage.jsx';
import SeoPage from './pages/SeoPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bang" element={<BangPage />} />
      <Route path="/jin" element={<JinPage />} />
      <Route path="/seo" element={<SeoPage />} />
    </Routes>
  );
}
