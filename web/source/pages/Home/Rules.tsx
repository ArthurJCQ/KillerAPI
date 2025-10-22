import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

interface RuleItemProps {
  number: number;
  titleKey: string;
  textKey: string;
}

function RuleItem({ number, titleKey, textKey }: RuleItemProps) {
  const { t } = useTranslation();
  const HeadingComponent = number === 3 ? Typography.H2 : Typography.H3;

  return (
    <div className="flex items-center rounded-lg py-8 my-2 cursor-pointer gap-8 transition-all duration-300 ease-in-out hover:bg-white/5 hover:translate-x-[10px] md:flex-row flex-col">
      <span className="hidden md:flex items-center justify-center ml-4 mr-12 text-white text-5xl font-bold transition-all duration-300">
        {number}.
      </span>
      <div className="flex flex-col gap-2">
        <HeadingComponent>{t(titleKey)}</HeadingComponent>
        <p className="text-lg">{t(textKey)}</p>
      </div>
    </div>
  );
}

const RULES = [
  {
    number: 1,
    titleKey: 'home.first.rule.title',
    textKey: 'home.first.rule.text',
  },
  {
    number: 2,
    titleKey: 'home.second.rule.title',
    textKey: 'home.second.rule.text',
  },
  {
    number: 3,
    titleKey: 'home.third.rule.title',
    textKey: 'home.third.rule.text',
  },
] as const;

export function Rules() {
  return (
    <>
      {RULES.map((rule) => (
        <RuleItem
          key={rule.number}
          number={rule.number}
          titleKey={rule.titleKey}
          textKey={rule.textKey}
        />
      ))}
    </>
  );
}
