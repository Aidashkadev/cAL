import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { personalities, PersonalityData } from '../data/personalities-exetended';

const PersonalitiesScreen: React.FC = () => {
  const { t } = useLanguage();
  const [selectedPerson, setSelectedPerson] = useState<PersonalityData | null>(null);

  return (
    <div className="space-y-8 pb-10">
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-[#A67C52] mb-2">
          👥 {t('Даңктуулар', 'Даңктуулар')}
        </h1>
        <p className="text-[#6B5D4F]">
          {t('Кыргызстандын улуу инсандары', 'Великие личности Кыргызстана')}
        </p>
      </div>

      {/* Список личностей */}
      <div className="grid grid-cols-1 gap-4">
        {personalities.map((person) => (
          <div
            key={person.id}
            onClick={() => setSelectedPerson(person)}
            className="bg-white rounded-3xl p-5 flex items-center gap-5 cursor-pointer hover:shadow-md active:scale-[0.985] transition-all border border-transparent hover:border-[#A67C52]/20"
          >
            {/* Аватар */}
            <div className="w-16 h-16 bg-[#F8F4ED] rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 border border-[#A67C52]/10">
              {person.nameKy[0]}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg text-[#2C2416] truncate">
                {person.nameKy}
              </h3>
              <p className="text-[#A67C52] text-sm">{person.categoryKy}</p>
              <p className="text-xs text-gray-500 mt-1">{person.years}</p>
            </div>

            <div className="text-[#A67C52] text-2xl">→</div>
          </div>
        ))}
      </div>

      {/* Модальное окно с детальной информацией */}
      {selectedPerson && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-end"
          onClick={() => setSelectedPerson(null)}
        >
          <div 
            className="bg-white w-full max-h-[90vh] overflow-auto rounded-t-3xl p-8"
            onClick={e => e.stopPropagation()}
          >
            {/* Шапка */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="text-5xl mb-4">{selectedPerson.nameKy[0]}</div>
                <h2 className="text-3xl font-bold text-[#A67C52]">{selectedPerson.nameKy}</h2>
                <p className="text-gray-600">{selectedPerson.nameRu}</p>
              </div>
              <button 
                onClick={() => setSelectedPerson(null)}
                className="text-3xl text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-8">
              {/* Годы и категория */}
              <div>
                <p className="text-sm text-gray-500">{selectedPerson.years}</p>
                <p className="text-[#A67C52] font-medium">{t(selectedPerson.categoryKy, selectedPerson.categoryRu)}</p>
              </div>

              {/* Биография */}
              <div>
                <h4 className="font-medium text-[#6B5D4F] mb-3">
                  {t('Биография', 'Биография')}
                </h4>
                <p className="text-[#4A3F35] leading-relaxed">
                  {t(selectedPerson.bioKy, selectedPerson.bioRu)}
                </p>
              </div>

              {/* Цитаты */}
              {selectedPerson.quotesKy.length > 0 && (
                <div>
                  <h4 className="font-medium text-[#6B5D4F] mb-4">
                    {t('Цитаталар', 'Цитаты')}
                  </h4>
                  <div className="space-y-4">
                    {selectedPerson.quotesKy.map((quote, index) => (
                      <div key={index} className="pl-4 border-l-4 border-[#A67C52]/40 italic text-[#4A3F35]">
                        «{t(quote, selectedPerson.quotesRu[index] || quote)}»
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => setSelectedPerson(null)}
              className="mt-12 w-full py-4 bg-[#A67C52] hover:bg-[#8B6342] text-white font-semibold rounded-2xl transition"
            >
              {t('Жабуу', 'Закрыть')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalitiesScreen;