import { H2 } from '@/components/h2';
import { useTranslation } from '@/translations/translate';

import { StepCard, type StepCardProps } from './step-card';

const STEPS: StepCardProps[] = [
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
