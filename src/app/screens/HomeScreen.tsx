import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import BirthYearCalculator from '../components/BirthYearCalculator';
import QuestManager from '../components/QuestManager';
import AchievementSystem from '../components/AchievementSystem';

const HomeScreen: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-8 pb-10">
      {/* Заголовок */}
      <div className="text-center py-8">
        <div className="text-6xl mb-3">🏔️</div>
        <h1 className="text-4xl font-bold text-[#A67C52] tracking-tight">
          {t('МУРАС', 'МУРАС')}
        </h1>
        <p className="text-[#6B5D4F] mt-2 text-lg">
          {t('Кыргыз маданиятынын мурасы', 'Наследие кыргызской культуры')}
        </p>
      </div>

      {/* Калькулятор года рождения */}
      <BirthYearCalculator />

      {/* Система квестов */}
      <div>
        <h2 className="text-xl font-semibold text-[#A67C52] mb-4 px-1">
          {t('Тапшырмалар', 'Текущие задания')}
        </h2>
        <QuestManager />
      </div>

      {/* Система достижений */}
      <div>
        <h2 className="text-xl font-semibold text-[#A67C52] mb-4 px-1">
          {t('Жетишкендиктер', 'Достижения')}
        </h2>
        <AchievementSystem />
      </div>

      {/* Призыв к действию */}
      <div className="bg-white rounded-3xl p-8 text-center border border-[#A67C52]/10">
        <p className="text-[#6B5D4F] text-lg leading-relaxed">
          {t(
            'Кыргызстандын байыркы маданиятын үйрөнүп, өз мурасыңызды сактаңыз',
            'Изучайте древнюю культуру Кыргызстана и сохраняйте своё наследие'
          )}
        </p>
      </div>
    </div>
  );
};

export default HomeScreen;