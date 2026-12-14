/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ComparisonSection from './components/ComparisonSection';
import AppShowcaseSection from './components/AppShowcaseSection';
import ModulesTabsSection from './components/ModulesTabsSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import RoadmapSection from './components/RoadmapSection';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import ConsultationSection from './components/ConsultationSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ComparisonSection />
        <AppShowcaseSection />
        <ModulesTabsSection />
        <CapabilitiesSection />
        <RoadmapSection />
        <PricingSection />
        <FaqSection />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}
