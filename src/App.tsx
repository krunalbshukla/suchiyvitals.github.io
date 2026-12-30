import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import type {
  AudienceSegment,
  AudienceSegmentId,
  ProductCategory,
  ProductCategoryId,
} from './data/brand';
import type { CategoryFilter, InquiryMode } from './utils/inquiry';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { TransparencySection } from './components/TransparencySection';
import { CategoryDetailModal } from './components/CategoryDetailModal';
import { ServeSection } from './components/ServeSection';
import { PartnershipBriefModal } from './components/PartnershipBriefModal';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [preferredMode, setPreferredMode] = useState<InquiryMode>('waitlist');
  const [preferredAudience, setPreferredAudience] = useState<AudienceSegmentId>('b2c');
  const [preferredCategory, setPreferredCategory] = useState<CategoryFilter>('all');
  const [presetVersion, setPresetVersion] = useState(0);

  const scrollToContact = (
    mode: InquiryMode,
    audience: AudienceSegmentId,
    category: CategoryFilter
  ) => {
    setPreferredMode(mode);
    setPreferredAudience(audience);
    setPreferredCategory(category);
    setPresetVersion((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryForInquiry = (categoryId: ProductCategoryId) => {
    setSelectedCategory(null);
    scrollToContact('waitlist', 'b2c', categoryId);
  };

  const handleSelectAudience = (segment: AudienceSegment) => {
    scrollToContact(segment.inquiryMode, segment.id, 'all');
  };

  const handleStartB2BFromBrief = () => {
    setBriefOpen(false);
    scrollToContact('b2b', 'b2b', 'all');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-paper text-ink">
        <Navbar onContactClick={() => scrollToContact('waitlist', 'b2c', 'all')} />

        <main className="flex-1">
          <HeroSection
            onJoinWaitlist={() => scrollToContact('waitlist', 'b2c', 'all')}
          />
          <AboutSection />
          <ProductsSection
            onInspectCategory={(category) => setSelectedCategory(category)}
            onSelectForInquiry={handleSelectCategoryForInquiry}
          />
          <TransparencySection />
          <ServeSection
            onSelectAudience={handleSelectAudience}
            onOpenBrief={() => setBriefOpen(true)}
          />
          <FaqSection />
          <ContactSection
            preferredMode={preferredMode}
            preferredAudience={preferredAudience}
            preferredCategory={preferredCategory}
            presetVersion={presetVersion}
          />
        </main>

        <Footer />

        <CategoryDetailModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
          onNotifyCategory={handleSelectCategoryForInquiry}
        />

        <PartnershipBriefModal
          open={briefOpen}
          onClose={() => setBriefOpen(false)}
          onStartInquiry={handleStartB2BFromBrief}
        />
      </div>
    </MotionConfig>
  );
}
