import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface Quest {
  id: number;
  titleKy: string;
  titleRu: string;
  xp: number;
  completed: boolean;
}

const QuestManager: React.FC = () => {
  const { t } = useLanguage();
  
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 1,
      titleKy: "Ай-Күн календарын изилде",
      titleRu: "Изучи календарь Ай-Күн",
      xp: 100,
      completed: false,
    },
    {
      id: 2,
      titleKy: "3 сакралдык жерди табуу",
      titleRu: "Найти 3 сакральных места",
      xp: 150,
      completed: false,
    },
    {
      id: 3,
      titleKy: "Манас жөнүндө окуу",
      titleRu: "Прочитать о Манасе",
      xp: 200,
      completed: true,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newQuestKy, setNewQuestKy] = useState('');
  const [newQuestRu, setNewQuestRu] = useState('');
  const [newQuestXp, setNewQuestXp] = useState(100);

  const toggleComplete = (id: number) => {
    setQuests(quests.map(q => 
      q.id === id ? { ...q, completed: !q.completed } : q
    ));
  };

  const deleteQuest = (id: number) => {
    setQuests(quests.filter(q => q.id !== id));
  };

  const addQuest = () => {
    if (!newQuestKy.trim() || !newQuestRu.trim()) return;

    const newQuest: Quest = {
      id: Date.now(),
      titleKy: newQuestKy.trim(),
      titleRu: newQuestRu.trim(),
      xp: newQuestXp,
      completed: false,
    };

    setQuests([...quests, newQuest]);
    setNewQuestKy('');
    setNewQuestRu('');
    setNewQuestXp(100);
    setShowForm(false);
  };

  const totalXP = quests.reduce((sum, q) => sum + (q.completed ? q.xp : 0), 0);

  return (
    <div className="bg-card rounded-3xl p-6 border border-accent/30">
      <div className="flex justify-between items-center mb-5">
        <h3 className="font-bold text-xl text-accent">{t('Тапшырмалар', 'Задачи')}</h3>
        <div className="text-sm text-textSecondary">
          {totalXP} XP
        </div>
      </div>

      {/* Список квестов */}
      <div className="space-y-3 mb-6">
        {quests.map((quest) => (
          <div
            key={quest.id}
            className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
              quest.completed 
                ? 'border-green-500/30 bg-green-500/10 opacity-75' 
                : 'border-accent/20'
            }`}
          >
            <button
              onClick={() => toggleComplete(quest.id)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                quest.completed 
                  ? 'bg-green-500 border-green-500' 
                  : 'border-textSecondary'
              }`}
            >
              {quest.completed && <span className="text-white text-xs">✓</span>}
            </button>

            <div className="flex-1 min-w-0">
              <p className={`font-medium ${quest.completed ? 'line-through text-textSecondary' : ''}`}>
                {t(quest.titleKy, quest.titleRu)}
              </p>
              <p className="text-xs text-accent flex items-center gap-1">
                ⭐ {quest.xp} XP
              </p>
            </div>

            <button
              onClick={() => deleteQuest(quest.id)}
              className="text-red-500 hover:text-red-600 text-xl p-1"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      {/* Кнопка добавления */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full py-3 border border-dashed border-accent/50 rounded-2xl text-accent hover:bg-accent/10 transition flex items-center justify-center gap-2"
      >
        + {t('Тапшырма кошуу', 'Добавить задачу')}
      </button>

      {/* Форма добавления */}
      {showForm && (
        <div className="mt-4 p-5 bg-background rounded-2xl border border-accent/30 space-y-4">
          <input
            type="text"
            value={newQuestKy}
            onChange={(e) => setNewQuestKy(e.target.value)}
            placeholder={t('Название на кыргызском', 'Название на кыргызском')}
            className="w-full bg-card border border-accent/30 rounded-xl px-4 py-3"
          />
          <input
            type="text"
            value={newQuestRu}
            onChange={(e) => setNewQuestRu(e.target.value)}
            placeholder={t('Название на русском', 'Название на русском')}
            className="w-full bg-card border border-accent/30 rounded-xl px-4 py-3"
          />
          <div className="flex gap-3">
            <input
              type="number"
              value={newQuestXp}
              onChange={(e) => setNewQuestXp(parseInt(e.target.value) || 100)}
              className="w-24 bg-card border border-accent/30 rounded-xl px-4 py-3"
            />
            <span className="self-center text-textSecondary">XP</span>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={addQuest}
              className="flex-1 bg-accent text-black font-bold py-3 rounded-2xl hover:brightness-110"
            >
              {t('Кошуу', 'Добавить')}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 border border-accent/50 py-3 rounded-2xl"
            >
              {t('Жокко чыгаруу', 'Отмена')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestManager;