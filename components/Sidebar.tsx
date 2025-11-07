
import React from 'react';
import { Tool, User } from '../types';

// Icons
const LayoutDashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>;
const MovieIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m10 14 4 2-4 2"/><path d="M8 12h.01"/><path d="M16 12h.01"/><path d="M8 18h.01"/><path d="M16 18h.01"/></svg>;
const ImageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const Volume2Icon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>;
const MessageSquareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const LogOutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
// FIX: Add VideoIcon for the Animate Image tool.
const VideoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;

const toolConfig = {
  [Tool.Dashboard]: { icon: <LayoutDashboardIcon />, label: Tool.Dashboard },
  [Tool.MovieGenerator]: { icon: <MovieIcon />, label: Tool.MovieGenerator },
  [Tool.ImageGenerator]: { icon: <ImageIcon />, label: Tool.ImageGenerator },
  // FIX: Add Animate Image tool to the sidebar configuration.
  [Tool.AnimateImage]: { icon: <VideoIcon />, label: Tool.AnimateImage },
  [Tool.SearchData]: { icon: <SearchIcon />, label: Tool.SearchData },
  [Tool.TextToSpeech]: { icon: <Volume2Icon />, label: Tool.TextToSpeech },
  [Tool.Chat]: { icon: <MessageSquareIcon />, label: Tool.Chat },
};

interface SidebarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  onLogout: () => void;
  user: User | null;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTool, setActiveTool, onLogout, user }) => {
  return (
    <aside className="hidden sm:flex flex-col w-64 bg-base-200 fixed inset-y-0">
      <div className="flex items-center justify-center h-20 border-b border-base-300">
        <h1 className="text-2xl font-bold animate-text-gradient bg-gradient-to-r from-accent via-gold to-accent bg-clip-text text-transparent bg-[200%_auto]">
            T Tools
        </h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {Object.values(Tool).map((tool) => {
          const config = toolConfig[tool];
          if (!config) return null;
          return (
            <button
              key={tool}
              onClick={() => setActiveTool(tool)}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                activeTool === tool
                  ? 'bg-accent text-white'
                  : 'text-text-secondary hover:bg-base-300 hover:text-text-primary'
              }`}
            >
              <span className="w-6 h-6 mr-3">{config.icon}</span>
              {config.label}
            </button>
          );
        })}
      </nav>
      {user && (
          <div className="px-4 py-6 border-t border-base-300">
              <button
                  onClick={onLogout}
                  className="w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg text-text-secondary hover:bg-base-300 hover:text-text-primary transition-colors duration-200"
                >
                  <LogOutIcon />
                  <span className="ml-3">Logout</span>
              </button>
          </div>
      )}
    </aside>
  );
};

export default Sidebar;
