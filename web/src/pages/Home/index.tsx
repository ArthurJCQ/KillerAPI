import { DownloadCTA } from './DownloadCTA';
import { Features } from './Features';
import { Hero } from './Hero';
import { HowToPlay } from './HowToPlay';
import { MissionShowcase } from './MissionShowcase';

export function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Global background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blood rounded-full opacity-8 blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-red-900 rounded-full opacity-10 blur-3xl animate-pulse [animation-delay:1s]" />
      </div>

      <Hero />
      <Features />
      <MissionShowcase />
      <HowToPlay />
      <DownloadCTA />
    </div>
  );
}
