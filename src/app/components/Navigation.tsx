import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface NavigationProps {
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeScreen, setActiveScreen }) => {
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', labelKy: 'Башкы', labelRu: 'Главная', icon: '🏠' },
    { id: 'map', labelKy: 'Карта', labelRu: 'Карта', icon: '🗺️' },
    { id: 'calendar', labelKy: 'Ай-Күн', labelRu: 'Календарь', icon: '📅' },
    { id: 'animals', labelKy: 'Мүчөл', labelRu: 'Животные', icon: '✨' },
    { id: 'personalities', labelKy: 'Даңктуулар', labelRu: 'Личности', icon: '👥' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-accent/30 z-50">
      <div className="max-w-2xl mx-auto px-2 py-1">
        <div className="flex justify-around">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveScreen(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-2xl transition-all ${
                activeScreen === item.id 
                  ? 'text-accent scale-110' 
                  : 'text-textSecondary hover:text-text'
              }`}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">
                {t(item.labelKy, item.labelRu)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;