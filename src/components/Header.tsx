'use client';

import { useLanguage } from '../lib/LanguageContext';

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="bg-surface dark:bg-surface-dim border-b border-outline-variant dark:border-outline">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-touch-target-min w-full max-w-container-max mx-auto">
            {/* Brand Logo */}
            <a href="/" className="text-primary dark:text-primary-fixed-dim font-headline-md text-headline-md flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>directions_bus</span>
                BusTiming.com
            </a>

            {/* Actions */}
            <div className="flex items-center gap-4">
                {/* Trailing Secondary Action (Language) */}
                <div className="hidden md:flex items-center gap-2 text-on-surface-variant cursor-pointer hover:bg-surface-container-high transition-colors px-2 py-1 rounded">
                    <span className="material-symbols-outlined text-[20px]">language</span>
                    <select 
                        className="bg-transparent border-none text-label-lg font-label-lg focus:ring-0 p-0 pr-6 text-on-surface-variant cursor-pointer"
                        value={language}
                        // @ts-ignore
                        onChange={(e) => setLanguage(e.target.value)}
                    >
                        <option value="English">English</option>
                        <option value="Odia">Odia</option>
                        <option value="Hindi">Hindi</option>
                    </select>
                </div>

                {/* Trailing Primary Action (Contribute) */}
                <a href="/contribute" className="text-primary font-label-lg text-label-lg hover:bg-surface-container-high transition-colors px-4 py-2 rounded-lg cursor-pointer active:scale-95 flex items-center gap-2">
                    {t('contribute')}
                </a>
            </div>
        </div>
    </header>
  );
}
