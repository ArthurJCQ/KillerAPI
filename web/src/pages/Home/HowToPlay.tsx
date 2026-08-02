import { useTranslation } from '@miskoune/translate';

import { H2, H3 } from '@/components/Typography';
import { type TranslationKey } from '@/translations';

interface Step {
  number: number;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

const STEPS: Step[] = [
  {
    number: 1,
    titleKey: 'home.how.to.play.step1.title',
    descriptionKey: 'home.how.to.play.step1.description',
  },
  {
    number: 2,
    titleKey: 'home.how.to.play.step2.title',
    descriptionKey: 'home.how.to.play.step2.description',
  },
  {
    number: 3,
    titleKey: 'home.how.to.play.step3.title',
    descriptionKey: 'home.how.to.play.step3.description',
  },
  {
    number: 4,
    titleKey: 'home.how.to.play.step4.title',
    descriptionKey: 'home.how.to.play.step4.description',
  },
];

function StepCard({ number, titleKey, descriptionKey }: Step) {
  const { t } = useTranslation();

  return (
    <div className="relative">
      {/* Connector line (desktop only, between cards) */}
      {number < 4 && (
        <div className="hidden lg:block absolute top-16 left-[calc(50%+2rem)] w-[calc(100%+2rem)] h-0.5 bg-gradient-to-r from-blood/40 to-transparent z-0" />
      )}

      <div className="relative h-full bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-blood/50 transition-all duration-300 overflow-hidden">
        {/* Ghost number */}
        <span className="absolute -top-4 -right-2 text-8xl font-black text-white/5 select-none pointer-events-none">
          {String(number).padStart(2, '0')}
        </span>

        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blood/15 border border-blood/40 text-blood-light font-bold mb-6">
          {number}
        </span>

        <H3 className="mb-4">{t(titleKey)}</H3>
        <p className="text-gray-400 leading-relaxed">{t(descriptionKey)}</p>
      </div>
    </div>
  );
}

export function HowToPlay() {
  const { t } = useTranslation();

  return (
    <section id="how-to-play" className="pt-10 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {t('home.how.to.play.title')}
          </H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('home.how.to.play.subtitle')}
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
