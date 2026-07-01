import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Features from './components/Features';
import AdvancedFeatures from './components/AdvancedFeatures';
import MLPredictive from './components/MLPredictive';
import UseCases from './components/UseCases';
import CaseStudy from './components/CaseStudy';
import Pricing from './components/Pricing';
import PricingJustification from './components/PricingJustification';
import Comparison from './components/Comparison';
import Security from './components/Security';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <AdvancedFeatures />
      <MLPredictive />
      <UseCases />
      <CaseStudy />
      <Pricing />
      <PricingJustification />
      <Comparison />
      <Security />
      <FinalCTA />
      <Footer />
    </main>
  );
}
