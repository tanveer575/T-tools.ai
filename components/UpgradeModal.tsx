
import React from 'react';
import Card from './common/Card';
import Button from './common/Button';

interface UpgradeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpgrade: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onUpgrade }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-[fadeIn_0.3s_ease-in-out]">
            <Card className="max-w-md w-full border-gold">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gold mb-4">Free Limit Reached!</h2>
                    <p className="text-text-secondary mb-6">
                        You've used all your free generations for this tool. Please create an account or log in to continue.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Button variant="secondary" onClick={onClose}>
                            Maybe Later
                        </Button>
                        <Button onClick={onUpgrade}>
                            Upgrade Now
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default UpgradeModal;
