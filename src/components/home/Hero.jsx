import { Sparkles } from 'lucide-react';
import SearchBar from '../articles/SearchBar';
import HeroGraphic from './HeroGraphic';

export default function Hero({ searchQuery, setSearchQuery, onSearchSubmit }) {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={15} aria-hidden="true" />
            <span>Independent High-Clarity Printer Knowledge Base</span>
          </div>
          <h1>Bright, Step-by-Step Guides for Canon, HP &amp; Epson Printers</h1>
          <p>
            Solve setup, driver installation, nozzle checks, and Wi-Fi issues with crystal-clear
            educational walkthroughs written in plain language.
          </p>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSubmit={onSearchSubmit}
          />
        </div>
        <HeroGraphic />
      </div>
    </section>
  );
}
