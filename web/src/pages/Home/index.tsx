import { DownloadCTA } from './DownloadCTA';
import { Hero } from './Hero';
import { HowToPlay } from './HowToPlay';

export function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Global background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Subtle animated purple blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500 rounded-full opacity-8 blur-3xl animate-pulse" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-purple-600 rounded-full opacity-6 blur-3xl animate-pulse" />
      </div>

      {/* Page content */}
      <Hero />
      <HowToPlay />
      <DownloadCTA />
    </div>
  );
}
