import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { animals, AnimalData } from '../data/animals';

const BirthYearCalculator: React.FC = () => {
  const { t } = useLanguage();
  const [birthYear, setBirthYear] = useState<string>('');
  const [result, setResult] = useState<AnimalData | null>(null);

  const calculateAnimal = () => {
    const year = parseInt(birthYear);
    if (!year || year < 1900 || year > 2100) return;

    const baseYear = 2020; // Чычкан
    let diff = year - baseYear;
    let index = diff % 12;
    if (index < 0) index = 12 + index;

    setResult(animals[index]);
  };

  return (
    <div className="bg-card rounded-3xl p-6 border border-accent/30">
      <h3 className="text-accent font-bold text-lg mb-4">
        {t('Өзүңдү тап', 'Найди себя')}
      </h3>
      
      <div className="flex gap-3">
        <input
          type="number"
          value={birthYear}
          onChange={(e) => setBirthYear(e.target.value)}
          placeholder={t('Мисалы: 1995', 'Например: 1995')}
          min="1900"
          max="2100"
          className="flex-1 bg-background border border-accent/30 rounded-2xl px-4 py-3 text-lg focus:outline-none focus:border-accent"
        />
        <button
          onClick={calculateAnimal}
          className="bg-gradient-to-r from-accent to-accentLight text-black font-bold px-6 rounded-2xl hover:brightness-110 transition"
        >
          {t('Табуу', 'Найти')}
        </button>
      </div>

      {result && (
        <div className="mt-6 p-4 bg-background rounded-2xl border border-accent/20">
          <div className="text-6xl text-center mb-3">{result.icon}</div>
          <h4 className="text-center text-2xl font-bold text-accent">{result.nameKy}</h4>
          <p className="text-center text-sm text-textSecondary">({result.nameRu})</p>
          <p className="mt-3 text-center text-textSecondary">{result.descriptionKy}</p>
        </div>
      )}
    </div>
  );
};

export default BirthYearCalculator;