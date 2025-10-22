import { Typography } from '@/components/Typography';
import { type TranslationKey, useTranslation } from '@/translations';

interface StepCardProps {
  number: number;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

function StepCard({ number, titleKey, descriptionKey }: StepCardProps) {
  const { t } = useTranslation();

  return (
    <div className="relative">
      {/* Connector line (hidden on mobile, shown on desktop for non-last items) */}
      {number < 4 && (
        <div className="hidden lg:block absolute top-16 left-[calc(50%+2rem)] w-[calc(100%+2rem)] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent z-0" />
      )}

      <div className="relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 group">
        {/* Title */}
        <Typography.H3 className="mb-4 text-center">
          {t(titleKey)}
        </Typography.H3>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed text-center">
          {t(descriptionKey)}
        </p>
      </div>
    </div>
  );
}

const STEPS = [
  {
    number: 1,
    titleKey: 'home.how.to.play.step1.title' as TranslationKey,
    descriptionKey: 'home.how.to.play.step1.description' as TranslationKey,
  },
  {
    number: 2,
    titleKey: 'home.how.to.play.step2.title' as TranslationKey,
    descriptionKey: 'home.how.to.play.step2.description' as TranslationKey,
  },
  {
    number: 3,
    titleKey: 'home.how.to.play.step3.title' as TranslationKey,
    descriptionKey: 'home.how.to.play.step3.description' as TranslationKey,
  },
  {
    number: 4,
    titleKey: 'home.how.to.play.step4.title' as TranslationKey,
    descriptionKey: 'home.how.to.play.step4.description' as TranslationKey,
  },
] as const;

export function HowToPlay() {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-6 bg-zinc-950/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Typography.H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {t('home.how.to.play.title')}
          </Typography.H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Suivez ces étapes simples pour commencer votre première partie
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              titleKey={step.titleKey}
              descriptionKey={step.descriptionKey}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
