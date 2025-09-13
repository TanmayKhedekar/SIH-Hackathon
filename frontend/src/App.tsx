import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';

// 🔹 Create placeholder auth components (you’ll make these in components/ folder)
import { Login } from './components/Login';
import { Signup } from './components/Signup';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'landing' | 'chat'>('login');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleLoginSuccess = () => {
    setCurrentView('landing'); // after login, go to landing
  };

  const handleSignupSuccess = () => {
    setCurrentView('login'); // after signup, go to login
  };

  const handleStartChat = () => {
    setCurrentView('chat');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleSwitchToSignup = () => {
    setCurrentView('signup');
  };

  const handleSwitchToLogin = () => {
    setCurrentView('login');
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguage(language);
  };

  const handleLogout = () => {
    setCurrentView("login"); // Redirect user to login page
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Show Header only after login/signup */}
      {(currentView === 'landing' || currentView === 'chat') && (
        <Header
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'login' && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onSwitchToSignup={handleSwitchToSignup}
        />
      )}

      {currentView === 'signup' && (
        <Signup
          onSignupSuccess={handleSignupSuccess}
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}

      {currentView === 'landing' && (
        <LandingPage
          selectedLanguage={selectedLanguage}
          onStartChat={handleStartChat}
        />
      )}

      {currentView === 'chat' && (
        <ChatInterface
          selectedLanguage={selectedLanguage}
          onBackToLanding={handleBackToLanding}
        />
      )}
    </div>
  );
}

export default App;
