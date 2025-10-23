import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function Header() {
  const { i18n } = useTranslation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const currentLanguage = i18n.language;

  const languages = [
    { code: 'en-US', label: 'EN' },
    { code: 'fr-FR', label: 'FR' },
  ];

  const toggleLanguage = () => {
    const newLanguage = currentLanguage === 'en-US' ? 'fr-FR' : 'en-US';
    i18n.changeLanguage(newLanguage);
    localStorage.setItem('locale', newLanguage);
  };

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Determine if scrolled past a threshold

          // Show/hide header based on scroll direction
          if (currentScrollY < lastScrollY || currentScrollY < 50) {
            // Scrolling up or near top
            setIsVisible(true);
          } else if (currentScrollY > lastScrollY && currentScrollY > 50) {
            // Scrolling down
            setIsVisible(false);
          }

          setLastScrollY(currentScrollY);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent',
        {
          'translate-y-0': isVisible,
          '-translate-y-full': !isVisible,
        },
      )}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-end">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="group relative flex items-center gap-2 px-4 py-2 bg-gray-800/50 hover:bg-gray-800 rounded-full border border-gray-700 hover:border-purple-500/50 transition-all duration-300 cursor-pointer overflow-hidden"
            aria-label="Toggle language"
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Flags and labels */}
            <div className="relative flex items-center gap-2">
              {languages.map((language) => (
                <div
                  key={language.code}
                  className={clsx(
                    'flex items-center gap-1.5 transition-all duration-300',
                    {
                      'scale-110 text-white': currentLanguage === language.code,
                      'scale-90 opacity-50': currentLanguage !== language.code,
                    },
                  )}
                >
                  <span className="text-sm font-semibold tracking-wide">
                    {language.label}
                  </span>
                </div>
              ))}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
