import { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuButton from './MenuButton.jsx';
import Sidebar from './Sidebar.jsx';
import homeIcon from '../../assets/b-home-mini.svg';
import { pretextData } from '../data/pretextData.js';

const contentSections = [
  { key: 'intro', fallback: '자기소개', className: 'profile-section-intro' },
  { key: 'tech', fallback: '관심 기술 및 관련 기업', className: 'profile-section-tech' },
  { key: 'future', fallback: 'Future Plan', className: 'profile-section-future' },
];

export default function PageLayout({ pageKey, typoSrc, typoAlt }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pageData = pretextData[pageKey]?.sections ?? {};

  return (
    <main className={`profile-page profile-page-${pageKey}`}>
      <MenuButton onClick={() => setIsSidebarOpen(true)} />
      <Link className="page-home-link" to="/" aria-label="Home으로 이동">
        <img src={homeIcon} alt="" aria-hidden="true" />
      </Link>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <section className="profile-main-section" aria-label={`${typoAlt} main`}>
        <div className="profile-hero-content">
          <img className={`profile-typo profile-typo-${pageKey}`} src={typoSrc} alt={typoAlt} />
          <p className="profile-subtitle">Watasiwa Jinsoodesu</p>
        </div>
      </section>
      {contentSections.map((section) => (
        <section key={section.key} className={`profile-content-section ${section.className}`}>
          <span>{pageData[section.key] || section.fallback}</span>
        </section>
      ))}
    </main>
  );
}
