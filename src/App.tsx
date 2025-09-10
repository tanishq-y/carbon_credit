import { useState } from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { CreatePinScreen } from './components/CreatePinScreen';
import { CreateProfileScreen } from './components/CreateProfileScreen';
import { DashboardWithSidebar } from './components/DashboardWithSidebar';

type AppState = 'onboarding' | 'login' | 'createPin' | 'createProfile' | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppState>('onboarding');

  const handleOnboardingComplete = () => {
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    setCurrentScreen('createPin');
  };

  const handlePinComplete = () => {
    setCurrentScreen('createProfile');
  };

  const handleProfileComplete = () => {
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setCurrentScreen('onboarding');
  };

  const handleBack = () => {
    switch (currentScreen) {
      case 'createPin':
        setCurrentScreen('login');
        break;
      case 'createProfile':
        setCurrentScreen('createPin');
        break;
      default:
        break;
    }
  };

  return (
    <div className={currentScreen === 'dashboard' ? '' : 'max-w-sm mx-auto bg-white min-h-screen shadow-xl'}>
      {currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
      {currentScreen === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      {currentScreen === 'createPin' && (
        <CreatePinScreen onComplete={handlePinComplete} onBack={handleBack} />
      )}
      {currentScreen === 'createProfile' && (
        <CreateProfileScreen onComplete={handleProfileComplete} onBack={handleBack} />
      )}
      {currentScreen === 'dashboard' && (
        <DashboardWithSidebar onLogout={handleLogout} />
      )}
    </div>
  );
}