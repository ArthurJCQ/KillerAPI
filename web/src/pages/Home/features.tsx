import { H2 } from '@/components/h2';
import { H3 } from '@/components/h3';
import { m } from '@/paraglide/messages';

interface Feature {
  icon: string;
  title: () => string;
  description: () => string;
}

const FEATURES: Feature[] = [
  {
    icon: '🕵️',
    title: m.home_features_stealth_title,
    description: m.home_features_stealth_description,
  },
  {
    icon: '🥂',
    title: m.home_features_social_title,
    description: m.home_features_social_description,
  },
  {
    icon: '👥',
    title: m.home_features_crowd_title,
    description: m.home_features_crowd_description,
  },
  {
    icon: '♾️',
    title: m.home_features_replay_title,
    description: m.home_features_replay_description,
  },
];

export function Features() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {m.home_features_title()}
          </H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {m.home_features_subtitle()}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.icon}
              className="group relative bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-blood/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-5">{feature.icon}</div>
              <H3 className="text-xl mb-3">{feature.title()}</H3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
