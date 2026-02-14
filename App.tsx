

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OverviewSection } from './components/OverviewSection';
import { FeatureSection } from './components/FeatureSection';
import { ExplorationSection } from './components/ExplorationSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
      <Navbar />
      <main>
        <Hero />

        {/* Overview Section */}
        <OverviewSection />

        {/* Section inspired by Hartmann Ventures layout */}
        <FeatureSection />

        {/* Section inspired by Synthmol layout */}
        <ExplorationSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
