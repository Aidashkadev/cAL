import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { months, MonthData } from '../data/months';

const CalendarScreen: React.FC = () => {
  const { t } = useLanguage();
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const currentMonth: MonthData = months[currentMonthIndex];

  const goPrev = () => {
    setCurrentMonthIndex((prev) => (prev === 0 ? 11 : prev - 1));
    setShowInfo(false);
  };

  const goNext = () => {
    setCurrentMonthIndex((prev) => (prev === 11 ? 0 : prev + 1));
    setShowInfo(false);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#A67C52] mb-1">
          {t('Ай-Күн', 'Ай-Күн')}
        </h1>
        <p className="text-[#6B5D4F]">{t('Кыргыз календары', 'Кыргызский календарь')}</p>
      </div>

      {/* Переключатель месяцев */}
      <div className="flex items-center justify-between bg-white rounded-3xl p-4 shadow-sm">
        <button onClick={goPrev} className="text-3xl w-12 h-12 hover:bg-gray-100 rounded-2xl transition">←</button>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-[#A67C52]">{currentMonth.nameKy}</div>
          <div className="text-sm text-gray-500">{currentMonth.russianMonth}</div>
        </div>

        <button onClick={goNext} className="text-3xl w-12 h-12 hover:bg-gray-100 rounded-2xl transition">→</button>
      </div>

      {/* Информация о месяце */}
      <div className="bg-white rounded-3xl p-6">
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="w-full text-left flex justify-between items-center py-2 text-[#A67C52] font-medium"
        >
          <span>{t('Маалымат', 'Информация')}</span>
          <span>{showInfo ? '↑' : '↓'}</span>
        </button>

        {showInfo && (
          <div className="mt-4 text-[#4A3F35] leading-relaxed">
            {t(currentMonth.descriptionKy, currentMonth.descriptionRu)}
          </div>
        )}
      </div>

      {/* Значение названия месяца */}
      <div className="bg-white rounded-3xl p-6 text-center">
        <p className="text-sm text-gray-500 mb-1">{t('Мааниси', 'Значение')}</p>
        <p className="text-lg font-medium text-[#6B5D4F]">
          {t(currentMonth.meaningKy, currentMonth.meaningRu)}
        </p>
      </div>
    </div>
  );
};

export default CalendarScreen;