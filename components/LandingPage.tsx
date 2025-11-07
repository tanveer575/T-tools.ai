import React from 'react';
import Button from './common/Button';

interface LandingPageProps {
  onGetStarted: () => void;
  onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLoginClick }) => {
  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-center">
      <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-text-primary">
            T Tools
          </h1>
          <Button onClick={onLoginClick} variant="secondary">
            Login
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold animate-text-gradient bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent bg-[200%_auto]">
            T Tools
          </h1>
          <p className="mt-4 text-xl text-text-secondary">
            A suite of powerful AI tools to bring your creative ideas to life. From movie scripts to animated videos, we've got you covered.
          </p>
          <div className="mt-8">
            <Button onClick={onGetStarted}>
              Get Started for Free
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;