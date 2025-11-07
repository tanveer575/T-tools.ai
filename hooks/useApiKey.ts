
import { useState, useEffect, useCallback } from 'react';

// Mock window.aistudio for environments where it might not exist.
// FIX: Define an explicit AIStudio interface to match existing type declarations and resolve the error.
declare global {
    interface AIStudio {
        hasSelectedApiKey: () => Promise<boolean>;
        openSelectKey: () => Promise<void>;
    }
    interface Window {
        aistudio?: AIStudio;
    }
}

export const useApiKey = () => {
    const [isKeySelected, setIsKeySelected] = useState<boolean | null>(null);

    const checkApiKey = useCallback(async () => {
        if (window.aistudio) {
            try {
                const hasKey = await window.aistudio.hasSelectedApiKey();
                setIsKeySelected(hasKey);
            } catch (error) {
                console.error("Error checking for API key:", error);
                setIsKeySelected(false);
            }
        } else {
             console.warn("window.aistudio not found. Assuming API key is set via environment variable.");
             setIsKeySelected(true); // Default to true if aistudio is not present
        }
    }, []);

    useEffect(() => {
        checkApiKey();
    }, [checkApiKey]);

    const selectKey = useCallback(async () => {
        if (window.aistudio) {
            try {
                await window.aistudio.openSelectKey();
                // Optimistically assume selection was successful.
                // A failed API call later will prompt the user again.
                setIsKeySelected(true);
            } catch (error) {
                console.error("Error opening API key selection:", error);
            }
        }
    }, []);
    
    const resetKeySelection = useCallback(() => {
        setIsKeySelected(false);
    }, []);

    return { isKeySelected, selectKey, resetKeySelection, checkApiKey };
};