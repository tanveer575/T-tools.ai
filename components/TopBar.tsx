
import React from 'react';
import { User, Tool } from '../types';

interface TopBarProps {
  user: User | null;
  tool: Tool;
}

const TopBar: React.FC<TopBarProps> = ({ user, tool }) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase() || 'G';
  }
  
  const displayName = user?.name || 'Guest User';

  return (
    <header className="flex items-center justify-between h-20 px-4 sm:px-6 md:px-8 bg-base-200/50 backdrop-blur-lg border-b border-base-300">
      <h2 className="text-xl font-bold text-text-primary">{tool}</h2>
      <div className="flex items-center space-x-4">
        <span className="text-text-secondary hidden sm:inline">{displayName}</span>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-gold flex items-center justify-center text-base-100 font-bold">
            {getInitials(displayName)}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
