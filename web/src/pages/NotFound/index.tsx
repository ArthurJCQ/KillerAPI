import { useNavigate } from 'react-router-dom';

import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

import notFoundImage from './images/404.png';

export function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[calc(100vh-200px)] flex items-center justify-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[15%] w-[300px] h-[300px] bg-purple-500 rounded-full opacity-10 blur-3xl animate-pulse" />
        <div className="absolute bottom-[15%] left-[10%] w-[350px] h-[350px] bg-purple-600 rounded-full opacity-8 blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* Image Section */}
          <div className="relative w-full max-w-md lg:max-w-lg">
            <div className="relative">
              {/* Image container */}
              <div className="relative overflow-hidden">
                <img
                  src={notFoundImage}
                  alt="404 - Page not found"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl space-y-6">
            <Typography.H1 className="text-5xl lg:text-6xl !font-black bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
              {t('notfound.title')}
            </Typography.H1>

            <Typography.H2 className="!text-xl lg:!text-2xl !font-medium text-gray-300 !pb-0">
              {t('notfound.description')}
            </Typography.H2>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
              <button
                onClick={() => navigate('/')}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl font-bold text-white text-lg shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10">{t('notfound.back')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              <button
                onClick={() => navigate(-1)}
                className="px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold text-white text-lg border-2 border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                {t('notfound.previous')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
