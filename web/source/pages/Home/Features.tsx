import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

interface FeatureCardProps {
  icon: string;
  titleKey: string;
  descriptionKey: string;
  gradient: string;
}

function FeatureCard({
  icon,
  titleKey,
  descriptionKey,
  gradient,
}: FeatureCardProps) {
  const { t } = useTranslation();

  return (
    <div className="group relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
      {/* Gradient glow on hover */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl ${gradient}`}
      />

      <div className="relative z-10">
        {/* Icon */}
        <div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 ${gradient}`}
        >
          <span className="text-3xl">{icon}</span>
        </div>

        {/* Title */}
        <Typography.H3 className="mb-4">{t(titleKey)}</Typography.H3>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed">{t(descriptionKey)}</p>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: '👥',
    titleKey: 'home.features.multiplayer.title',
    descriptionKey: 'home.features.multiplayer.description',
    gradient: 'bg-gradient-to-br from-purple-500 to-pink-500',
  },
  {
    icon: '🎯',
    titleKey: 'home.features.missions.title',
    descriptionKey: 'home.features.missions.description',
    gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500',
  },
  {
    icon: '⚡',
    titleKey: 'home.features.realtime.title',
    descriptionKey: 'home.features.realtime.description',
    gradient: 'bg-gradient-to-br from-yellow-500 to-orange-500',
  },
  {
    icon: '🎉',
    titleKey: 'home.features.social.title',
    descriptionKey: 'home.features.social.description',
    gradient: 'bg-gradient-to-br from-green-500 to-emerald-500',
  },
] as const;

export function Features() {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Typography.H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {t('home.features.title')}
          </Typography.H2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.titleKey}
              icon={feature.icon}
              titleKey={feature.titleKey}
              descriptionKey={feature.descriptionKey}
              gradient={feature.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
