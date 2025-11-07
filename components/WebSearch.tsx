
import React, { useState } from 'react';
import { searchWeb, SearchResult } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';
import { Tool, User } from '../types';

interface WebSearchProps {
    onUpgrade: () => void;
    user: User | null;
}

const WebSearch: React.FC<WebSearchProps> = ({ onUpgrade, user }) => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<SearchResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        if (!user && getUsage(Tool.SearchData) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const searchResult = await searchWeb(query);
            setResult(searchResult);
            if (!user) recordUsage(Tool.SearchData);
        } catch (err) {
            setError('Failed to perform search. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const usageCount = getUsage(Tool.SearchData);

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card>
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 text-text-primary">Google Search</h2>
                        <p className="text-text-secondary mb-6">Ask a question to get answers grounded in real-time information from Google Search.</p>
                    </div>
                     {!user && (
                        <div className="text-right">
                            <p className="text-sm text-text-secondary">Free uses remaining:</p>
                            <p className="text-lg font-bold text-accent">{Math.max(0, USAGE_LIMIT - usageCount)}</p>
                        </div>
                    )}
                </div>
                <form onSubmit={handleSubmit} className="flex items-center gap-4">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g., What are the latest advancements in AI?"
                        className="w-full bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                        disabled={isLoading}
                    />
                    <Button type="submit" isLoading={isLoading} disabled={!query.trim()}>
                        Search
                    </Button>
                </form>
            </Card>

            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {result && (
                <Card>
                    <h3 className="text-xl font-bold mb-4">Search Results</h3>
                    <div className="prose prose-invert max-w-none text-text-secondary">
                        <p>{result.text}</p>
                    </div>
                    {result.sources && result.sources.length > 0 && (
                         <div className="mt-6">
                            <h4 className="font-semibold text-text-primary mb-2">Sources:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                {result.sources.map((source, index) => (
                                    <li key={index} className="text-sm">
                                        <a href={source.web?.uri} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                                           {source.web?.title || source.web?.uri}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </Card>
            )}
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default WebSearch;
