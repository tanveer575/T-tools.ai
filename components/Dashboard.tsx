
import React from 'react';
import { Tool, User } from '../types';
import Card from './common/Card';

const ZapIcon = (props: React.ComponentProps<'svg'>) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const MovieIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m10 14 4 2-4 2"/><path d="M8 12h.01"/><path d="M16 12h.01"/><path d="M8 18h.01"/><path d="M16 18h.01"/></svg>;
const ImageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const Volume2Icon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>;
const MessageSquareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
// FIX: Add VideoIcon for the Animate Image tool.
const VideoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;

const toolLinks = [
    { tool: Tool.MovieGenerator, icon: <MovieIcon />, description: 'Generate creative movie ideas or scripts.' },
    { tool: Tool.ImageGenerator, icon: <ImageIcon />, description: 'Create stunning images from text prompts.' },
    // FIX: Add Animate Image tool to the dashboard.
    { tool: Tool.AnimateImage, icon: <VideoIcon />, description: 'Bring static images to life with animation.' },
    { tool: Tool.SearchData, icon: <SearchIcon />, description: 'Fetch and visualize insights from Google Search.' },
    { tool: Tool.TextToSpeech, icon: <Volume2Icon />, description: 'Convert text into natural human-like voice.' },
    { tool: Tool.Chat, icon: <MessageSquareIcon />, description: 'Chat with the advanced Gemini 2.5 Pro model.' },
];

interface DashboardProps {
    setActiveTool: (tool: Tool) => void;
    user: User | null;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveTool, user }) => {
    const userName = user?.name || 'Creator';

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-text-primary">Welcome back, {userName}!</h1>
                <p className="mt-2 text-lg text-text-secondary">AI Tools for Every Imagination.</p>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-text-primary mb-4">Your Creative Workspace</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {toolLinks.map(({ tool, icon, description }) => (
                        <button key={tool} onClick={() => setActiveTool(tool)} className="text-left group">
                            <Card className="h-full border-slate-700 group-hover:border-accent transition-all duration-300 transform group-hover:-translate-y-1">
                                <div className="flex items-center mb-3">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-base-100 mr-4 text-accent">
                                        {icon}
                                    </div>
                                    <h4 className="text-lg font-bold text-text-primary">{tool}</h4>
                                </div>
                                <p className="text-text-secondary text-sm">{description}</p>
                            </Card>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
