import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import HeroSection from '@/app/components/HeroSection';
import ManifestoSection from '@/app/components/ManifestoSection';
import EventPathsSection from '@/app/components/EventPathsSection';
import SpaceAndTasteSection from '@/app/components/SpaceAndTasteSection';
import JourneySection from '@/app/components/JourneySection';
import GalleryTeaserSection from '@/app/components/GalleryTeaserSection';
import VisitFormSection from '@/app/components/VisitFormSection';

export default function HomePage() {
  return (
    <main id="conteudo" className="relative">
      <Header />
      <HeroSection />
      <ManifestoSection />
      <EventPathsSection />
      <SpaceAndTasteSection />
      <GalleryTeaserSection />
      <JourneySection />
      <VisitFormSection photo />
      <Footer />
      <MobileActionBar />
    </main>
  );
}