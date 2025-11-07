
import React, { useState } from 'react';
import { animateImage } from '../services/geminiService';
import Card from './common/Card';
import Button from './common/Button';
import { useApiKey } from '../hooks/useApiKey';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';
import { Tool, User } from '../types';

interface VideoGeneratorProps {
    onUpgrade: () => void;
    user: User | null;
}

const VideoGenerator: React.FC<VideoGeneratorProps> = ({ onUpgrade, user }) => {
    const [prompt, setPrompt] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
    const [isLoading, setIsLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { isKeySelected, selectKey, resetKeySelection } = useApiKey();

    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64String = (event.target?.result as string).split(',')[1];
                setImageBase64(base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || !imageBase64 || !imageFile) return;
        
        if (!user && getUsage(Tool.AnimateImage) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        if (!isKeySelected) {
            await selectKey();
        }

        setIsLoading(true);
        setError(null);
        setVideoUrl(null);

        try {
            const imagePayload = {
                imageBytes: imageBase64,
                mimeType: imageFile.type,
            };
            const url = await animateImage(prompt, imagePayload, aspectRatio);
            setVideoUrl(url);
            if (!user) recordUsage(Tool.AnimateImage);
        } catch (err: any) {
            if (err.message?.includes("Requested entity was not found.")) {
                setError("API key is invalid. Please select a valid key.");
                resetKeySelection();
            } else {
                setError('Failed to generate video. Please try again.');
            }
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    const usageCount = getUsage(Tool.AnimateImage);

    return (
        <div className="space-y-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card>
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">Animate Image</h2>
                    </div>
                     {!user && (
                        <div className="text-right">
                            <p className="text-sm text-text-secondary">Free uses remaining:</p>
                            <p className="text-lg font-bold text-accent">{Math.max(0, USAGE_LIMIT - usageCount)}</p>
                        </div>
                    )}
                </div>

                 {!isKeySelected && (
                    <div className="mb-4 p-4 bg-yellow-900/50 border border-yellow-700 rounded-lg text-yellow-300">
                        <p className="font-semibold">Action Required</p>
                        <p className="text-sm">This feature uses a model that requires you to select an API key with billing enabled. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline">Learn more</a>.</p>
                        <Button onClick={selectKey} className="mt-2">Select API Key</Button>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                     <p className="text-sm text-text-secondary p-3 bg-base-200/50 rounded-lg border border-base-300">
                        <span className="font-bold text-text-primary">Instructions:</span> Upload an image and describe the animation you want to create.
                    </p>
                    <div>
                        <label htmlFor="image-upload" className="block text-sm font-medium text-text-secondary mb-2">Step 1: Upload Image</label>
                        <input
                            id="image-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="w-full text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-white hover:file:bg-accent/90"
                            disabled={isLoading}
                        />
                    </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary">Step 2: Choose Aspect Ratio</label>
                        <div className="flex flex-wrap gap-2">
                            {(['16:9', '9:16'] as const).map(ar => (
                                <button
                                    key={ar}
                                    type="button"
                                    onClick={() => setAspectRatio(ar)}
                                    className={`px-4 py-2 text-sm rounded-md ${aspectRatio === ar ? 'bg-accent text-white' : 'bg-base-200 hover:bg-base-300'}`}
                                >
                                    {ar}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="prompt" className="block text-sm font-medium text-text-secondary mb-2">Step 3: Describe the Animation</label>
                        <textarea
                            id="prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., Make the clouds move, gentle breeze."
                            className="w-full h-24 bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                            disabled={isLoading}
                        />
                    </div>
                    <Button type="submit" isLoading={isLoading} disabled={!prompt.trim() || !imageFile}>
                        Animate
                    </Button>
                </form>
            </Card>

            {error && <Card><p className="text-red-500">{error}</p></Card>}

            {videoUrl && (
                <Card>
                    <h3 className="text-xl font-bold mb-4">Generated Animation</h3>
                    <video src={videoUrl} controls autoPlay loop className="w-full rounded-md" />
                </Card>
            )}
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default VideoGenerator;