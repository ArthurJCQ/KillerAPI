import { useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

import { type SessionQuery } from '@/services/player/types';

import { DownloadCTA } from './DownloadCTA';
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
    <div className="relative overflow-hidden">
      {/* Global background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Subtle animated purple blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500 rounded-full opacity-8 blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-purple-600 rounded-full opacity-6 blur-3xl" />
      </div>

      {/* Page content */}
      <Hero />
      <GamePreview />
      <HowToPlay />
      <DownloadCTA />
    </div>
  );
}
