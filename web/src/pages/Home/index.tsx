import { DownloadCTA } from './download-cta';
import { Features } from './features';
import { Hero } from './hero';
import { HowToPlay } from './how-to-play';
import { MissionShowcase } from './mission-showcase';

export function HomePage() {
  return (
    <div className="relative overflow-hidden">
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
