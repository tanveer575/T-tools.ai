
import React, { useState, useRef } from 'react';
import { generateSpeech } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';
import { Tool, User } from '../types';

interface TextToSpeechProps {
    onUpgrade: () => void;
    user: User | null;
}

const TextToSpeech: React.FC<TextToSpeechProps> = ({ onUpgrade, user }) => {
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const base64ToBlob = (base64: string, mimeType: string) => {
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: mimeType });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;

        if (!user && getUsage(Tool.TextToSpeech) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        setIsLoading(true);
        setError(null);
        setAudioUrl(null);

        try {
            const base64Audio = await generateSpeech(text);
            const audioBlob = base64ToBlob(base64Audio, 'audio/mpeg');
            const url = URL.createObjectURL(audioBlob);
            setAudioUrl(url);
            if (!user) recordUsage(Tool.TextToSpeech);
        } catch (err) {
            setError('Failed to generate speech. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const usageCount = getUsage(Tool.TextToSpeech);

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card>
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 text-text-primary">Text-to-Speech</h2>
                        <p className="text-text-secondary mb-6">Convert written text into natural-sounding speech.</p>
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
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="e.g., Hello, world! This is a test of the text-to-speech generator."
                        className="w-full h-32 bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                        disabled={isLoading}
                    />
                    <Button type="submit" isLoading={isLoading} disabled={!text.trim()}>
                        Generate Speech
                    </Button>
                </form>
            </Card>

            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {audioUrl && (
                <Card>
                    <h3 className="text-xl font-bold mb-4">Generated Audio</h3>
                    <audio ref={audioRef} src={audioUrl} controls className="w-full" />
                </Card>
            )}
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default TextToSpeech;
