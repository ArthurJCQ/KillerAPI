import { useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

import { type SessionQuery } from '@/services/player/types';

import { DownloadCTA } from './DownloadCTA';
import { Features } from './Features';
import { GamePreview } from './GamePreview';
import { Hero } from './Hero';
import { HowToPlay } from './HowToPlay';

export function HomePage() {
  const navigate = useNavigate();
  const { session } = useOutletContext<SessionQuery>();

  useEffect(() => {
    if (session?.room?.id) {
      navigate(`/room/${session.room.id}`);
    }
  }, [navigate, session?.room?.id]);

  return (
    <div className="overflow-hidden">
      <Hero />
      <Features />
      <GamePreview />
      <HowToPlay />
      <DownloadCTA />
    </div>
  );
}
