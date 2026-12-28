import { H2 } from '@/components/h2';
import { m } from '@/paraglide/messages';

import { StepCard, type StepCardProps } from './step-card';

const STEPS: StepCardProps[] = [
  {
    number: 1,
    title: m.home_how_to_play_step1_title,
    description: m.home_how_to_play_step1_description,
  },
  {
    number: 2,
    title: m.home_how_to_play_step2_title,
    description: m.home_how_to_play_step2_description,
  },
  {
    number: 3,
    title: m.home_how_to_play_step3_title,
    description: m.home_how_to_play_step3_description,
  },
  {
    number: 4,
    title: m.home_how_to_play_step4_title,
    description: m.home_how_to_play_step4_description,
  },
];

export function HowToPlay() {
  return (
    <section id="how-to-play" className="pt-10 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {m.home_how_to_play_title()}
          </H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {m.home_how_to_play_subtitle()}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((step) => (
            <StepCard key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
