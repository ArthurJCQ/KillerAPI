import { H2 } from '@/components/h2';
import { H3 } from '@/components/h3';
import { type TranslationKey } from '@/translations';
import { useTranslation } from '@/translations/translate';

interface Feature {
  icon: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

const FEATURES: Feature[] = [
  {
    icon: '🕵️',
    titleKey: 'home.features.stealth.title',
    descriptionKey: 'home.features.stealth.description',
  },
  {
    icon: '🥂',
    titleKey: 'home.features.social.title',
    descriptionKey: 'home.features.social.description',
  },
  {
    icon: '👥',
    titleKey: 'home.features.crowd.title',
    descriptionKey: 'home.features.crowd.description',
  },
  {
    icon: '♾️',
    titleKey: 'home.features.replay.title',
    descriptionKey: 'home.features.replay.description',
  },
];

export function Features() {
  const { t } = useTranslation();

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {t('home.features.title')}
          </H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('home.features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.titleKey}
              className="group relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-blood/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-5">{feature.icon}</div>
              <H3 className="text-xl mb-3">{t(feature.titleKey)}</H3>
              <p className="text-gray-400 leading-relaxed">
                {t(feature.descriptionKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
