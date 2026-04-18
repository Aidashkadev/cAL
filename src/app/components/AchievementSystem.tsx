import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface Achievement {
  id: number;
  icon: string;
  nameKy: string;
  nameRu: string;
  descriptionKy: string;
  descriptionRu: string;
  requirement: number;
  current: number;
  unlocked: boolean;
}

const AchievementSystem: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const achievements: Achievement[] = [
    {
      id: 1,
      icon: "🏔️",
      nameKy: "Тоо Баатыры",
      nameRu: "Горный Герой",
      descriptionKy: "Изучи 5 горных сакральных мест",
      descriptionRu: "Изучи 5 горных сакральных мест",
      requirement: 5,
      current: 5,
      unlocked: true,
    },
    {
      id: 2,
      icon: "📚",
      nameKy: "Окурман",
      nameRu: "Книголюб",
      descriptionKy: "Прочитай о 10 личностях",
      descriptionRu: "Прочитай о 10 личностях",
      requirement: 10,
      current: 6,
      unlocked: false,
    },
    {
      id: 3,
      icon: "🗺️",
      nameKy: "Саякатчы",
      nameRu: "Путешественник",
      descriptionKy: "Изучи все области",
      descriptionRu: "Изучи все области",
      requirement: 7,
      current: 3,
      unlocked: false,
    },
    {
      id: 4,
      icon: "⭐",
      nameKy: "Тарыхчы",
      nameRu: "Историк",
      descriptionKy: "Набери 100 XP",
      descriptionRu: "Набери 100 XP",
      requirement: 100,
      current: 100,
      unlocked: true,
    },
    {
      id: 5,
      icon: "🎯",
      nameKy: "Манасчы",
      nameRu: "Манасчи",
      descriptionKy: "Выполни 50 заданий",
      descriptionRu: "Выполни 50 заданий",
      requirement: 50,
      current: 15,
      unlocked: false,
    },
    {
      id: 6,
      icon: "🔥",
      nameKy: "Күн сайын келүүчү",
      nameRu: "Ежедневный визит",
      descriptionKy: "Используй приложение 30 дней",
      descriptionRu: "Используй приложение 30 дней",
      requirement: 30,
      current: 12,
      unlocked: false,
    },
    {
      id: 7,
      icon: "🏆",
      nameKy: "Чемпион",
      nameRu: "Чемпион",
      descriptionKy: "Достигни 20 уровня",
      descriptionRu: "Достигни 20 уровня",
      requirement: 20,
      current: 12,
      unlocked: false,
    },
    {
      id: 8,
      icon: "💎",
      nameKy: "Улуу Билимдүү",
      nameRu: "Великий Знаток",
      descriptionKy: "Изучи все разделы",
      descriptionRu: "Изучи все разделы",
      requirement: 100,
      current: 45,
      unlocked: false,
    },
  ];

  const progress = (current: number, requirement: number) => Math.min((current / requirement) * 100, 100);

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {achievements.map((ach) => {
          const prog = progress(ach.current, ach.requirement);
          return (
            <div
              key={ach.id}
              onClick={() => setSelectedAchievement(ach)}
              className={`rounded-3xl p-5 border cursor-pointer transition-all hover:scale-105 ${
                ach.unlocked 
                  ? 'border-accent bg-gradient-to-br from-accent/10 to-transparent' 
                  : 'border-gray-600 opacity-70'
              }`}
            >
              <div className="text-4xl mb-3">{ach.icon}</div>
              
              {ach.unlocked ? (
                <div className="text-green-400 text-xs mb-1">✓ {t('Ачылды', 'Разблокировано')}</div>
              ) : (
                <div className="text-xs mb-1">🔒</div>
              )}

              <h4 className="font-bold text-base">{t(ach.nameKy, ach.nameRu)}</h4>
              
              <div className="mt-3 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-accentLight rounded-full transition-all"
                  style={{ width: `${prog}%` }}
                />
              </div>
              <p className="text-xs text-right mt-1 text-textSecondary">
                {ach.current}/{ach.requirement}
              </p>
            </div>
          );
        })}
      </div>

      {/* Модальное окно детали достижения */}
      {selectedAchievement && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4" onClick={() => setSelectedAchievement(null)}>
          <div 
            className="bg-card rounded-3xl max-w-md w-full p-8 border border-accent/30"
            onClick={e => e.stopPropagation()}
          >
            <div className="text-8xl text-center mb-6">{selectedAchievement.icon}</div>
            
            <h3 className="text-2xl font-bold text-center text-accent mb-2">
              {t(selectedAchievement.nameKy, selectedAchievement.nameRu)}
            </h3>
            
            <p className="text-center text-textSecondary mb-6">
              {t(selectedAchievement.descriptionKy, selectedAchievement.descriptionRu)}
            </p>

            <div className="h-2 bg-gray-700 rounded-full mb-2">
              <div 
                className="h-full bg-accent rounded-full"
                style={{ width: `${progress(selectedAchievement.current, selectedAchievement.requirement)}%` }}
              />
            </div>
            <p className="text-center text-sm mb-8">
              {selectedAchievement.current} / {selectedAchievement.requirement}
            </p>

            <button 
              onClick={() => setSelectedAchievement(null)}
              className="w-full py-4 bg-accent text-black font-bold rounded-2xl"
            >
              {t('Жабуу', 'Закрыть')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AchievementSystem;