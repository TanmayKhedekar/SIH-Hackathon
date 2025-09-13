import React, { useState } from 'react';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ChatInterface } from './components/ChatInterface';
import { LanguageProvider } from './context/LanguageContext';

// 🔹 Placeholder auth components
import { Login } from './components/Login';
import { Signup } from './components/Signup';

function AppContent() {
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'landing' | 'chat'>('login');

  const handleLoginSuccess = () => setCurrentView('landing');
  const handleSignupSuccess = () => setCurrentView('login');
  const handleStartChat = () => setCurrentView('chat');
  const handleBackToLanding = () => setCurrentView('landing');
  const handleSwitchToSignup = () => setCurrentView('signup');
  const handleSwitchToLogin = () => setCurrentView('login');
  const handleLogout = () => setCurrentView('login');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {(currentView === 'landing' || currentView === 'chat') && (
        <Header onLogout={handleLogout} />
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
        <LandingPage onStartChat={handleStartChat} />
      )}

      {currentView === 'chat' && (
        <ChatInterface onBackToLanding={handleBackToLanding} />
      )}
    </div>
  );
}

// Wrap entire app with LanguageProvider
function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
