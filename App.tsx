// FIX: Implement the main App component to manage application state, routing, and component rendering.
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { Tool, User } from './types';

// Components
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import MovieGenerator from './components/MovieGenerator';
import ImageGenerator from './components/ImageGenerator';
import VideoGenerator from './components/VideoGenerator';
import WebSearch from './components/WebSearch';
import TextToSpeech from './components/TextToSpeech';
import Chat from './components/Chat';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import VerifyEmailPage from './components/VerifyEmailPage';
import Loader from './components/common/Loader';


const App: React.FC = () => {
  type AppState = 'loading' | 'landing' | 'auth' | 'app' | 'verify-email';

  const [appState, setAppState] = useState<AppState>('loading');
  const [activeTool, setActiveTool] = useState<Tool>(Tool.Dashboard);
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setFirebaseUser(firebaseUser);
        if (firebaseUser.emailVerified) {
          setUser({
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email || '',
          });
          setAppState('app');
          setActiveTool(Tool.Dashboard);
        } else {
          setAppState('verify-email');
        }
      } else {
        const guestStarted = sessionStorage.getItem('guest-started');
        if (guestStarted) {
            setAppState('app');
        } else {
            setAppState('landing');
        }
        setUser(null);
        setFirebaseUser(null);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setFirebaseUser(null);
    setAppState('landing');
    sessionStorage.removeItem('guest-started');
  };
  
  const handleGetStarted = () => {
    setAppState('app');
    sessionStorage.setItem('guest-started', 'true');
  };
  
  const handleUpgrade = () => {
      setAppState('auth');
  }

  const renderTool = () => {
    switch (activeTool) {
      case Tool.Dashboard:
        return <Dashboard setActiveTool={setActiveTool} user={user} />;
      case Tool.MovieGenerator:
        return <MovieGenerator onUpgrade={handleUpgrade} user={user} />;
      case Tool.ImageGenerator:
        return <ImageGenerator onUpgrade={handleUpgrade} user={user} />;
      case Tool.AnimateImage:
        return <VideoGenerator onUpgrade={handleUpgrade} user={user} />;
      case Tool.SearchData:
        return <WebSearch onUpgrade={handleUpgrade} user={user} />;
      case Tool.TextToSpeech:
        return <TextToSpeech onUpgrade={handleUpgrade} user={user} />;
      case Tool.Chat:
        return <Chat onUpgrade={handleUpgrade} user={user} />;
      default:
        return <Dashboard setActiveTool={setActiveTool} user={user} />;
    }
  };

  const renderContent = () => {
    switch (appState) {
      case 'loading':
        return <div className="min-h-screen flex items-center justify-center bg-base-100"><Loader /></div>;
      case 'landing':
        return <LandingPage onGetStarted={handleGetStarted} onLoginClick={() => setAppState('auth')} />;
      case 'auth':
        return <AuthPage onAuthSuccess={() => { /* onAuthStateChanged will handle the state change */ }} onBackToLanding={() => setAppState('landing')} />;
       case 'verify-email':
        return <VerifyEmailPage onBackToLogin={handleLogout} />;
      case 'app':
        return (
          <div className="flex h-screen bg-base-100 text-text-primary">
            <Sidebar activeTool={activeTool} setActiveTool={setActiveTool} onLogout={handleLogout} user={user} />
            <div className="flex-1 flex flex-col sm:ml-64">
              <TopBar tool={activeTool} user={user} />
              <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                {renderTool()}
              </main>
            </div>
          </div>
        );
    }
  };

  return <>{renderContent()}</>;
};

export default App;
