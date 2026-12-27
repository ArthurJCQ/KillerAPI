import { H3 } from '@/components/h3';
import { type TranslationKey } from '@/translations';
import { useTranslation } from '@/translations/translate';

export interface StepCardProps {
  number: number;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

export function StepCard({ number, titleKey, descriptionKey }: StepCardProps) {
  const { t } = useTranslation();

  return (
    <div className="relative">
      {number < 4 && (
        <div className="hidden lg:block absolute top-16 left-[calc(50%+2rem)] w-[calc(100%+2rem)] h-0.5 bg-gradient-to-r from-blood/40 to-transparent z-0" />
      )}

      <div className="relative h-full bg-zinc-900/50 backdrop-blur-sm rounded-2xl p-8 border border-zinc-800 hover:border-blood/50 transition-all duration-300 overflow-hidden">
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
