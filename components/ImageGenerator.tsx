
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';
import { Tool, User, AspectRatio } from '../types';

interface ImageGeneratorProps {
    onUpgrade: () => void;
    user: User | null;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onUpgrade, user }) => {
    const [prompt, setPrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [isLoading, setIsLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        if (!user && getUsage(Tool.ImageGenerator) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        try {
            const base64Image = await generateImage(prompt, aspectRatio);
            setImageUrl(`data:image/jpeg;base64,${base64Image}`);
            if (!user) recordUsage(Tool.ImageGenerator);
        } catch (err) {
            setError('Failed to generate image. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const usageCount = getUsage(Tool.ImageGenerator);
    const availableAspectRatios: AspectRatio[] = ['1:1', '16:9', '9:16', '4:3', '3:4'];

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card>
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold mb-4 text-text-primary">Image Generator</h2>
                        <p className="text-text-secondary mb-6">Describe the image you want to create. Be as specific as you can.</p>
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
                        placeholder="e.g., A photorealistic image of an astronaut riding a horse on Mars."
                        className="w-full h-24 bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                        disabled={isLoading}
                    />
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">Aspect Ratio</label>
                        <div className="flex flex-wrap gap-2">
                            {availableAspectRatios.map(ar => (
                                <button
                                    key={ar}
                                    type="button"
                                    onClick={() => setAspectRatio(ar)}
                                    className={`px-4 py-2 text-sm rounded-md transition-colors ${aspectRatio === ar ? 'bg-accent text-white' : 'bg-base-200 hover:bg-base-300'}`}
                                >
                                    {ar}
                                </button>
                            ))}
                        </div>
                    </div>
                    <Button type="submit" isLoading={isLoading} disabled={!prompt.trim()}>
                        Generate Image
                    </Button>
                </form>
            </Card>

            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {imageUrl && (
                <Card>
                    <h3 className="text-xl font-bold mb-4">Generated Image</h3>
                    <img src={imageUrl} alt={prompt} className="w-full rounded-md" />
                </Card>
            )}
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default ImageGenerator;