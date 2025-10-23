import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center m-auto gap-4 justify-center w-[500px]">
      <Typography.H1 className="text-center">404</Typography.H1>
      <Typography.H2 className="text-center">
        {t('notfound.description')}
      </Typography.H2>
    </div>
  );
}
