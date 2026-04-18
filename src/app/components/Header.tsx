import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-accent/30">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🏔️</div>
          <div>
            <h1 className="font-bold text-xl text-accent">МУРАС</h1>
            <p className="text-xs text-textSecondary -mt-1">Наследие</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Переключатель языка */}
          <button
            onClick={() => setLanguage(language === 'ky' ? 'ru' : 'ky')}
            className="w-9 h-9 flex items-center justify-center text-xl hover:bg-accent/10 rounded-xl transition-colors"
            title={t('Тилди алмаштыруу', 'Сменить язык')}
          >
            🌐
          </button>

          {/* Переключатель темы */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center text-xl hover:bg-accent/10 rounded-xl transition-colors"
            title={t('Тема алмаштыруу', 'Сменить тему')}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;