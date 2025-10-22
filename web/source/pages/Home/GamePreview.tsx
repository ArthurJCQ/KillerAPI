import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

export function GamePreview() {
  const { t } = useTranslation();

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div>
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-semibold border border-green-500/30">
                Jeu de survie
              </span>
            </div>

            <Typography.H2 className="text-4xl md:text-5xl mb-6 leading-tight">
              Jeu de
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                survie
              </span>
            </Typography.H2>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {t('home.description')}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-400">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">
                    {t('home.first.rule.title')}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {t('home.first.rule.text')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-400">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">
                    {t('home.second.rule.title')}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {t('home.second.rule.text')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-400">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">
                    {t('home.third.rule.title')}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {t('home.third.rule.text')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Phone mockup */}
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />

            {/* Phone frame */}
            <div className="relative mx-auto max-w-[300px] lg:max-w-[350px]">
              <div className="relative bg-zinc-900 rounded-[3rem] p-3 shadow-2xl border border-zinc-800">
                {/* Phone notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-10" />

                {/* Phone screen */}
                <div className="relative bg-black rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                  {/* Simulated app interface */}
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                    {/* Status bar */}
                    <div className="flex items-center justify-between px-8 pt-4 text-white text-xs">
                      <span>07:28</span>
                      <div className="flex gap-1">
                        <div className="w-1 h-1 bg-white rounded-full" />
                        <div className="w-1 h-1 bg-white rounded-full" />
                        <div className="w-1 h-1 bg-white rounded-full" />
                      </div>
                    </div>

                    {/* Content area */}
                    <div className="px-6 py-8 space-y-6">
                      {/* Code display */}
                      <div className="text-center">
                        <p className="text-gray-400 text-xs mb-2">
                          Le code pour rejoindre cette partie est UZFV4.
                        </p>
                      </div>

                      {/* Stats cards */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                          <p className="text-white font-bold text-lg">4</p>
                          <p className="text-gray-400 text-xs">joueurs</p>
                        </div>
                        <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                          <p className="text-white font-bold text-lg">4</p>
                          <p className="text-gray-400 text-xs">missions</p>
                        </div>
                      </div>

                      {/* Conditions */}
                      <div className="bg-zinc-800/30 rounded-xl p-4 space-y-2">
                        <p className="text-white text-xs font-semibold mb-2">
                          Conditions de lancement de partie
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-green-400 text-xs">✓</span>
                          <p className="text-gray-300 text-xs">
                            Trois joueurs minimum (sans le maître de jeu)
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-green-400 text-xs">✓</span>
                          <p className="text-gray-300 text-xs">
                            Au moins autant de missions que de joueurs
                          </p>
                        </div>
                      </div>

                      {/* Start button */}
                      <button className="w-full bg-yellow-400 text-black font-bold py-3 rounded-xl text-sm">
                        Lancer la partie
                      </button>

                      {/* Players section */}
                      <div className="space-y-3">
                        <h3 className="text-white text-sm font-semibold">
                          Joueurs dans la partie
                        </h3>
                        <div className="bg-zinc-800/30 rounded-xl p-3 flex items-center gap-3">
                          <div className="w-10 h-10 bg-yellow-500 rounded-full" />
                          <div>
                            <p className="text-white text-xs font-semibold">
                              Mehdi
                            </p>
                            <p className="text-gray-400 text-xs">
                              N'a pas encore écrit de mission
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
