import { Typography } from '@/components/Typography';
import { useTranslation } from '@/translations';

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <div className="relative min-h-[calc(100vh-200px)] flex items-center justify-center overflow-hidden py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Main content card */}
          <div className="relative rounded-3xl p-8 md:p-12">
            {/* Decorative gradient border effect */}
            <div className="absolute inset-0 rounded-3xl" />

            {/* Header section */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg shadow-purple-500/50">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <Typography.H1 className="mb-4 text-4xl md:text-5xl !font-black bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                {t('contact.title')}
              </Typography.H1>

              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
                {t('contact.description')}
              </p>
            </div>

            {/* Email section */}
            <div className="flex flex-col items-center space-y-6 mb-8">
              <a
                href={`mailto:${t('contact.email')}`}
                className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl font-bold text-white text-lg md:text-xl shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  {t('contact.email')}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              <p className="text-sm text-gray-500">
                {t('contact.last.update')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
