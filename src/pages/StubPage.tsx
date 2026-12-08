import React from 'react';
import { Link } from 'react-router-dom';
import { HeaderBar } from '../components/Header';

interface StubPageProps {
  title: string;
  tag: string;
  description: string;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

export const StubPage: React.FC<StubPageProps> = ({
  title,
  tag,
  description,
  isMenuOpen,
  onToggleMenu,
}) => {
  return (
    <div className="stub-page">
      <HeaderBar isMenuOpen={isMenuOpen} onToggleMenu={onToggleMenu} visible />

      <main>
        <p className="stub-page__tag">{tag}</p>
        <h1 className="stub-page__title">{title}</h1>
        <p className="stub-page__copy">{description}</p>
        <Link to="/" className="stub-page__back">
          &larr; BACK TO HOME
        </Link>
      </main>

      <div className="footer-legal">
        <span>AVIRA WORLD STUDIO</span>
        <span>&copy; 2026 AVIRA WORLD</span>
      </div>
    </div>
  );
};
