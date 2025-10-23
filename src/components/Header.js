'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = useTranslations('navigation');
  const locale = useLocale();

  const navigationItems = [
    { key: 'home', href: `/${locale}` },
    { key: 'culture', href: `/${locale}/culture` },
    { key: 'rhythm', href: `/${locale}/rhythm` },
    { key: 'studio', href: `/${locale}/studio` },
    { key: 'flavors', href: `/${locale}/flavors` },
    { key: 'language', href: `/${locale}/language` },
    { key: 'library', href: `/${locale}/library` },
    { key: 'news', href: `/${locale}/news` },
    { key: 'content', href: `/${locale}/content` },
    { key: 'partners', href: `/${locale}/partners` },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <div className="w-10 h-10 gradient-gold rounded-full flex items-center justify-center">
              <span className="text-yellow-500 font-bold text-xl">S</span>
            </div>
            <span className="text-2xl font-bold gradient-hero bg-clip-text text-gray-900">
              SAKO
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.slice(0, 5).map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                {t(item.key)}
              </Link>
            ))}
            
            {/* Dropdown for remaining items */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium flex items-center">
                المزيد
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {navigationItems.slice(5).map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors duration-200"
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <div className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors duration-200 rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;