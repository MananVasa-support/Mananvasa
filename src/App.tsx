import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import DistinctionSection from './components/DistinctionSection';
import ResultsSection from './components/ResultsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ProgrammesSection from './components/ProgrammesSection';
import CredentialsSection from './components/CredentialsSection';
import FAQSection from './components/FAQSection';
import PhilosophySection from './components/PhilosophySection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative w-full">
      {/* Navbar floats above everything */}
      <Navbar />

      {/* Hero — full viewport with fixed video background */}
      <HeroSection />

      {/* Remaining sections scroll over the fixed video */}
      <div className="relative z-20">
        <ProblemSection />
        <DistinctionSection />
        <ResultsSection />
        <TestimonialsSection />
        <ProgrammesSection />
        <CredentialsSection />
        <FAQSection />
        <PhilosophySection />
        <FinalCTASection />
        <Footer />
      </div>
    </div>
  );
}

export default App;
