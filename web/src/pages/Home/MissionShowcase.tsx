import { useTranslation } from '@miskoune/translate';

import { H2 } from '@/components/Typography';
import { type TranslationKey } from '@/translations';

interface Mission {
  number: string;
  textKey: TranslationKey;
  rotation: string;
}

const MISSIONS: Mission[] = [
  { number: '013', textKey: 'home.missions.card1', rotation: '-rotate-2' },
  { number: '047', textKey: 'home.missions.card2', rotation: 'rotate-1' },
  { number: '082', textKey: 'home.missions.card3', rotation: '-rotate-1' },
  { number: '109', textKey: 'home.missions.card4', rotation: 'rotate-2' },
];

export function MissionShowcase() {
  const { t } = useTranslation();

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <H2 className="text-4xl md:text-5xl mb-6 bg-gradient-to-r from-white via-red-100 to-gray-400 bg-clip-text text-transparent">
            {t('home.missions.title')}
          </H2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('home.missions.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MISSIONS.map((mission) => (
            <div
              key={mission.number}
              className={`relative bg-zinc-900 rounded-xl p-6 border border-zinc-700/80 shadow-xl ${mission.rotation} hover:rotate-0 hover:scale-105 transition-transform duration-300`}
            >
              {/* Stamp */}
              <span className="absolute -top-3 -right-2 rotate-12 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-blood-light border-2 border-blood/70 rounded-sm bg-background/80">
                {t('home.missions.stamp')}
              </span>

              {/* Dossier header */}
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-gray-500 mb-1">
                {t('home.missions.label')}
              </p>
              <p className="font-mono text-2xl font-bold text-blood-light mb-4">
                #{mission.number}
              </p>

              <div className="h-px bg-gradient-to-r from-blood/50 to-transparent mb-4" />

              <p className="text-gray-300 leading-relaxed">
                {t(mission.textKey)}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 mt-14 max-w-xl mx-auto">
          {t('home.missions.footnote')}
        </p>
      </div>
    </section>
  );
}
