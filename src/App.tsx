import React, { useState } from 'react';
import { LanguageProvider } from './app/contexts/LanguageContext';
import { ThemeProvider } from './app/contexts/ThemeContext';

import Header from './app/components/Header';
import Navigation from './app/components/Navigation';

// Правильные импорты
import HomeScreen from './app/screens/HomeScreen';
import CalendarScreen from './app/screens/CalendarScreen';
import AnimalsScreen from './app/screens/AnimalScreen';
import PersonalitiesScreen from './app/screens/PersonalitiesScreen';
import MapScreen from './app/screens/MapScreen';

function App() {
  const [activeScreen, setActiveScreen] = useState<string>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'calendar':
        return <CalendarScreen />;
      case 'animals':
        return <AnimalsScreen />;
      case 'personalities':
        return <PersonalitiesScreen />;
      case 'map':
        return <MapScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-[#F8F4ED]">
          <Header />
          
          <main className="pt-20 pb-24 max-w-2xl mx-auto px-4">
            {renderScreen()}
          </main>

          <Navigation 
            activeScreen={activeScreen} 
            setActiveScreen={setActiveScreen} 
          />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;