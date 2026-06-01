import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const currentLng = i18n.language || 'en';

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'mr', label: 'मराठी' }
  ];

  return (
    <div className="flex items-center gap-1 bg-chocolate-800/10 p-1 rounded-full border border-chocolate-800/5">
      <Globe className="w-4 h-4 text-chocolate-800 ml-2 mr-1 opacity-70" />
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
            currentLng === lang.code
              ? 'bg-chocolate-800 text-cream-50 shadow-md'
              : 'text-chocolate-800/80 hover:bg-chocolate-800/10'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
