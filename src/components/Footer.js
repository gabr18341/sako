'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const t = useTranslations('footer');
  const locale = useLocale();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <Link href={`/${locale}`} className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 gradient-gold rounded-full flex items-center justify-center">
                <span className="text-yellow-900 font-bold text-2xl">S</span>
              </div>
              <span className="text-3xl font-bold gradient-hero bg-clip-text text-gray-200">
                SAKO
              </span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              {t('description')}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-400">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}/culture`} className="text-gray-300 hover:text-white transition-colors duration-200">
                  روح SAKO للثقافة
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/studio`} className="text-gray-300 hover:text-white transition-colors duration-200">
                  ستوديو SAKO
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/library`} className="text-gray-300 hover:text-white transition-colors duration-200">
                  المكتبة
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/news`} className="text-gray-300 hover:text-white transition-colors duration-200">
                  الأخبار
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-400">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-yellow-400" />
                <span className="text-gray-300">info@sako.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-yellow-400" />
                <span className="text-gray-300">+966 XX XXX XXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            {t('rights')}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href={`/${locale}/privacy`} className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              سياسة الخصوصية
            </Link>
            <Link href={`/${locale}/terms`} className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;