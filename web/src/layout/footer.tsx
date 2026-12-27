import { Link } from 'react-router-dom';

import { m } from '@/paraglide/messages';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gray-800 bg-gray-900/50 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <nav className="flex flex-col items-center md:items-start gap-3 pb-8 md:pb-0 border-b md:border-b-0 border-gray-800">
            <Link
              to="/"
              className="text-gray-400 hover:text-blood-light transition-colors duration-200 text-sm font-medium"
            >
              {m.home_page_title()}
            </Link>
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-blood-light transition-colors duration-200 text-sm font-medium"
            >
              {m.privacy_policy_title()}
            </Link>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-blood-light transition-colors duration-200 text-sm font-medium"
            >
              {m.contact_title()}
            </Link>
          </nav>

          <div className="flex flex-col items-center md:items-end gap-3 text-sm text-gray-600 pt-0 font-medium">
            <span className="flex items-center gap-2">{m.footer_hosted()}</span>
            <span>{m.footer_copyright({ year: currentYear })}</span>
            <span className="text-gray-500">
              {m.footer_made_by()}{' '}
              <a
                href="https://miskoune.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong className="text-gray-500 hover:text-blood-light transition-colors duration-200">
                  @miskoune
                </strong>
              </a>{' '}
              {m.footer_and()}{' '}
              <a
                href="https://x.com/astroguy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong className="text-gray-500 hover:text-blood-light transition-colors duration-200">
                  @astroguy
                </strong>
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
