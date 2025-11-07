
import React, { useState, useEffect, useRef } from 'react';
import { createChat } from '../services/geminiService';
import { ChatMessage, Tool, User } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { Chat as GeminiChat } from '@google/genai';
import { useUsageTracker } from '../hooks/useUsageTracker';
import UpgradeModal from './UpgradeModal';

interface ChatProps {
    onUpgrade: () => void;
    user: User | null;
}

const Chat: React.FC<ChatProps> = ({ onUpgrade, user }) => {
    const [chat, setChat] = useState<GeminiChat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    const { getUsage, recordUsage, USAGE_LIMIT } = useUsageTracker();
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        setChat(createChat());
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim() || !chat) return;

        if (!user && getUsage(Tool.Chat) >= USAGE_LIMIT) {
            setIsModalOpen(true);
            return;
        }

        const userMessage: ChatMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const result = await chat.sendMessageStream({ message: input });
            let modelResponse = '';
            
            setMessages(prev => [...prev, { role: 'model', text: '' }]);
            
            for await (const chunk of result) {
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = modelResponse;
                    return newMessages;
                });
            }
            if (!user) recordUsage(Tool.Chat);

        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { role: 'model', text: 'Sorry, something went wrong.' }]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const usageCount = getUsage(Tool.Chat);

    return (
        <div className="flex flex-col h-full animate-[fadeIn_0.5s_ease-in-out]">
            <Card className="flex-1 flex flex-col overflow-hidden">
                <div className="flex justify-between items-start border-b border-base-300 pb-4 mb-4">
                    <div>
                        <h2 className="text-2xl font-bold text-text-primary">Chat with Gemini</h2>
                    </div>
                     {!user && (
                        <div className="text-right">
                            <p className="text-sm text-text-secondary">Free messages:</p>
                            <p className="text-lg font-bold text-accent">{Math.max(0, USAGE_LIMIT - usageCount)}</p>
                        </div>
                    )}
                </div>
                <div className="flex-1 overflow-y-auto pr-4 -mr-4 space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg px-4 py-2 rounded-lg ${msg.role === 'user' ? 'bg-accent text-white' : 'bg-base-200 text-text-primary'}`}>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                <div className="mt-4 pt-4 border-t border-base-300">
                    <div className="flex items-center gap-4">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                            placeholder="Type your message..."
                            className="w-full bg-base-100 border border-base-300 rounded-md p-3 text-text-primary focus:ring-accent focus:border-accent"
                            disabled={isLoading}
                        />
                        <Button onClick={handleSend} isLoading={isLoading} disabled={!input.trim()}>
                            Send
                        </Button>
                    </div>
                </div>
            </Card>
            <UpgradeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpgrade={onUpgrade} />
        </div>
    );
};

export default Chat;
