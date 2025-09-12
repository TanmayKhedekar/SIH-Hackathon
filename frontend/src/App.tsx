import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'chat'>('landing');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleStartChat = () => {
    setCurrentView('chat');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        selectedLanguage={selectedLanguage}
        onLanguageChange={handleLanguageChange}
      />
      
      {currentView === 'landing' ? (
        <LandingPage 
          selectedLanguage={selectedLanguage}
          onStartChat={handleStartChat}
        />
      ) : (
        <ChatInterface 
          selectedLanguage={selectedLanguage}
          onBackToLanding={handleBackToLanding}
        />
      )}
    </div>
  );
}

export default App;