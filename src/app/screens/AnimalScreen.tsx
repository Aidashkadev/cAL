import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { animals, AnimalData } from '../data/animals';
import BirthYearCalculator from '../components/BirthYearCalculator';

const AnimalsScreen: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalData | null>(null);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#A67C52]">✨ {t('Мүчөл', 'Мүчөл')}</h1>
        <p className="text-[#6B5D4F] mt-1">{t('12 жылдык чыгыш календары', '12-летний восточный календарь')}</p>
      </div>

      {/* Калькулятор */}
      <BirthYearCalculator />

      {/* Сетка животных */}
      <div>
        <h2 className="text-xl font-semibold text-[#A67C52] mb-4 px-1">
          {t('12 жаныбар', '12 животных')}
        </h2>
        
        <div className="grid grid-cols-3 gap-4">
          {animals.map((animal) => (
            <div
              key={animal.id}
              onClick={() => setSelectedAnimal(animal)}
              className="bg-white rounded-3xl p-5 text-center cursor-pointer hover:shadow-md transition-all active:scale-95 border border-transparent hover:border-[#A67C52]/20"
            >
              <div className="text-5xl mb-3">{animal.icon}</div>
              <div className="font-semibold text-lg text-[#2C2416]">{animal.nameKy}</div>
              <div className="text-xs text-gray-500 mt-1">{animal.year}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Детальная информация о выбранном животном */}
      {selectedAnimal && (
        <div className="fixed inset-0 bg-black/70 flex items-end z-50" onClick={() => setSelectedAnimal(null)}>
          <div 
            className="bg-white w-full rounded-t-3xl p-8 max-h-[85vh] overflow-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="text-8xl mb-6">{selectedAnimal.icon}</div>
              <h3 className="text-3xl font-bold text-[#A67C52]">{selectedAnimal.nameKy}</h3>
              <p className="text-gray-500">({selectedAnimal.nameRu})</p>
            </div>

            <div className="mt-8 space-y-6">
              <p className="text-[#4A3F35] leading-relaxed">{selectedAnimal.descriptionKy}</p>

              <div>
                <p className="text-sm text-gray-500 mb-3">{t('Негизги сапаттар', 'Основные черты')}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedAnimal.traitsKy.map((trait, i) => (
                    <span key={i} className="bg-[#F8F4ED] text-[#6B5D4F] px-4 py-1.5 rounded-2xl text-sm">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-xs text-gray-500">
                  {t('Жылдары:', 'Годы:')} {selectedAnimal.year}, {selectedAnimal.year + 12}, {selectedAnimal.year + 24}...
                </p>
              </div>
            </div>

            <button 
              onClick={() => setSelectedAnimal(null)}
              className="mt-10 w-full py-4 bg-[#A67C52] text-white font-medium rounded-2xl"
            >
              {t('Жабуу', 'Закрыть')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimalsScreen;