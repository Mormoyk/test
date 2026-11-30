/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowToJoinSection } from './components/HowToJoinSection';
import { SegmentsSection } from './components/SegmentsSection';
import { ChallengeAndTeamSection } from './components/ChallengeAndTeamSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  InstitutesModal,
  RegistrationModal,
  SegmentDetailModal,
} from './components/Modals';
import { MathSegment } from './data/clubData';

export default function App() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerSegmentId, setRegisterSegmentId] = useState<string | undefined>(undefined);
  const [selectedSegment, setSelectedSegment] = useState<MathSegment | null>(null);
  const [institutesOpen, setInstitutesOpen] = useState(false);

  const openRegistration = (segmentId?: string) => {
    setRegisterSegmentId(segmentId);
    setRegisterOpen(true);
  };

  const handleRegisterFromSegment = (segmentId: string) => {
    setSelectedSegment(null);
    openRegistration(segmentId);
  };

  return (
    <div className="min-h-screen bg-[#040916] text-slate-50">
      <Navbar onOpenRegister={() => openRegistration()} />

      <main>
        <HeroSection
          onOpenRegister={() => openRegistration()}
          onOpenInstitutes={() => setInstitutesOpen(true)}
        />
        <HowToJoinSection onOpenRegister={() => openRegistration()} />
        <SegmentsSection onSelectSegment={(segment) => setSelectedSegment(segment)} />
        <ChallengeAndTeamSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer
        onOpenRegister={() => openRegistration()}
        onOpenInstitutes={() => setInstitutesOpen(true)}
      />

      <RegistrationModal
        isOpen={registerOpen}
        initialSegmentId={registerSegmentId}
        onClose={() => setRegisterOpen(false)}
      />

      <SegmentDetailModal
        segment={selectedSegment}
        onClose={() => setSelectedSegment(null)}
        onRegisterForSegment={handleRegisterFromSegment}
      />

      <InstitutesModal
        isOpen={institutesOpen}
        onClose={() => setInstitutesOpen(false)}
      />
    </div>
  );
}
