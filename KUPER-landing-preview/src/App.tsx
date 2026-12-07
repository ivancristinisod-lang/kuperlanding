import { MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { WhatsAppFloatButton } from './components/layout/WhatsAppFloatButton';
import { ContactSection } from './components/sections/ContactSection';
import { DoctorSection } from './components/sections/DoctorSection';
import { HeroSection } from './components/sections/HeroSection';
import { ResultsSection } from './components/sections/ResultsSection';
import { TreatmentsSection } from './components/sections/TreatmentsSection';
import { I18nProvider } from './i18n/useTranslation';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#102F3D]">
          <Header />

          <main className="flex-1 overflow-x-clip">
            <HeroSection />
            <TreatmentsSection />
            <DoctorSection />
            <ResultsSection />
            <ContactSection />
          </main>

          <Footer />
          <WhatsAppFloatButton />
        </div>
      </I18nProvider>
    </MotionConfig>
  );
}
