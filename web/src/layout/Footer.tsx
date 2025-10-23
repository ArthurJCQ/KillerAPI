import { Link } from 'react-router-dom';

import { useTranslation } from '@/translations';

export function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gray-800 bg-gray-900/50 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Navigation Links */}
          <nav className="flex flex-col gap-6 items-center lg:items-start">
            <Link
              to="/"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm font-medium"
            >
              {t('home.page.title')}
            </Link>
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm font-medium"
            >
              {t('privacy.policy.title')}
            </Link>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm font-medium"
            >
              {t('contact.title')}
            </Link>
          </nav>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © {currentYear} - Killerparty
          </div>
        </div>
      </div>
    </footer>
  );
}
