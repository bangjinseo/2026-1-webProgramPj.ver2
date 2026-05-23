import { useEffect, useState } from 'react';
import MenuButton from '../components/MenuButton.jsx';
import Sidebar from '../components/Sidebar.jsx';
import bg1 from '../../assets/bg-1.svg';
import bg2 from '../../assets/bg-2.svg';
import bg3 from '../../assets/bg-3.svg';
import bg4 from '../../assets/bg-4.svg';
import bg5 from '../../assets/bg-5.svg';
import homeHouse from '../../assets/b-home.svg';
import grass from '../../assets/grass.svg';

const backgrounds = [bg1, bg2, bg3, bg4, bg5];

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBackgroundIndex((current) => (current + 1) % backgrounds.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="home-screen">
      <div className="home-backgrounds" aria-hidden="true">
        {backgrounds.map((background, index) => (
          <img
            key={background}
            className={`home-background ${index === backgroundIndex ? 'is-active' : ''}`}
            src={background}
            alt=""
          />
        ))}
      </div>
      <img className="home-house" src={homeHouse} alt="" aria-hidden="true" />
      <img className="home-grass" src={grass} alt="" aria-hidden="true" />
      <MenuButton onClick={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </main>
  );
}
