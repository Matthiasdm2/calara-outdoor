import { useRouter } from 'next/router';

const LanguageSwitcher = () => {
  const router = useRouter();
  const { locales, locale: currentLocale } = router;

  const handleLanguageChange = (newLocale) => {
    router.push(router.asPath, router.asPath, { locale: newLocale, scroll: false });
  };

  return (
    <div className="flex items-center space-x-2">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => handleLanguageChange(locale)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
            currentLocale === locale
              ? 'bg-teak-600 text-white'
              : 'text-gray-600 hover:text-teak-600 hover:bg-gray-100'
          }`}
        >
          {locale === 'en' ? 'EN' : 'NL'}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
