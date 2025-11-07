
import React, { useState } from 'react';
import { generateMovieIdea } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';
import { Tool, User } from '../types';

interface MovieIdea {
    title: string;
    logline: string;
    synopsis: string;
}

interface MovieGeneratorProps {
    onUpgrade: () => void;
    user: User | null;
}

const MovieGenerator: React.FC<MovieGeneratorProps> = ({ onUpgrade, user }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [movieIdea, setMovieIdea] = useState<MovieIdea | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        if (!user && getUsage(Tool.MovieGenerator) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        setIsLoading(true);
        setError(null);
        setMovieIdea(null);

        try {
            const result = await generateMovieIdea(prompt);
            setMovieIdea(JSON.parse(result));
            if (!user) recordUsage(Tool.MovieGenerator);
        } catch (err) {
            setError('Failed to generate movie idea. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const usageCount = getUsage(Tool.MovieGenerator);

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card>
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 text-text-primary">Movie Idea Generator</h2>
                        <p className="text-text-secondary mb-6">Enter a concept, theme, or a few keywords to generate a unique movie idea.</p>
                    </div>
                    {!user && (
                        <div className="text-right">
                            <p className="text-sm text-text-secondary">Free uses remaining:</p>
                            <p className="text-lg font-bold text-accent">{Math.max(0, USAGE_LIMIT - usageCount)}</p>
                        </div>
                    )}
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A time-traveling detective in ancient Rome."
                        className="w-full h-24 bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                        disabled={isLoading}
                    />
                    <Button type="submit" isLoading={isLoading} disabled={!prompt.trim()}>
                        Generate Idea
                    </Button>
                </form>
            </Card>

            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {movieIdea && (
                <Card>
                    <h3 className="text-xl font-bold mb-2">{movieIdea.title}</h3>
                    <p className="text-gold font-semibold mb-4">{movieIdea.logline}</p>
                    <p className="text-text-secondary whitespace-pre-wrap">{movieIdea.synopsis}</p>
                </Card>
            )}
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default MovieGenerator;
