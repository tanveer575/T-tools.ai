// FIX: Implement AuthPage to manage and switch between login, registration, and email verification views.
import React, { useState } from 'react';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import VerifyEmailPage from './VerifyEmailPage';

interface AuthPageProps {
  onAuthSuccess: () => void;
  onBackToLanding: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess, onBackToLanding }) => {
  type AuthState = 'login' | 'register';
  const [authState, setAuthState] = useState<AuthState>('login');
  
  const renderContent = () => {
    switch (authState) {
      case 'register':
        return <RegisterPage onSuccess={onAuthSuccess} onSwitchToLogin={() => setAuthState('login')} />;
      case 'login':
      default:
        return <LoginPage onSuccess={onAuthSuccess} onSwitchToRegister={() => setAuthState('register')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 p-4 animate-[fadeIn_0.5s_ease-in-out]">
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
         <button onClick={onBackToLanding} className="text-text-secondary hover:text-text-primary transition-colors">&larr; Back to Home</button>
      </div>
       <div className="w-full max-w-md">
        <div className='text-center mb-8'>
             <h1 className="text-4xl font-bold animate-text-gradient bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent bg-[200%_auto]">
                T Tools
            </h1>
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default AuthPage;
