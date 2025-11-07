
import { useCallback } from 'react';
import { Tool } from '../types';

const USAGE_LIMIT = 3;
const USAGE_STORAGE_KEY = 't-tools-usage';

type UsageRecord = {
    [key in Tool]?: number;
};

export const useUsageTracker = () => {
    const getUsage = useCallback((tool: Tool): number => {
        const saved = localStorage.getItem(USAGE_STORAGE_KEY);
        if (!saved) return 0;
        const usageRecord: UsageRecord = JSON.parse(saved);
        return usageRecord[tool] || 0;
    }, []);
    
    const recordUsage = useCallback((tool: Tool) => {
        const saved = localStorage.getItem(USAGE_STORAGE_KEY);
        const usageRecord: UsageRecord = saved ? JSON.parse(saved) : {};
        usageRecord[tool] = (usageRecord[tool] || 0) + 1;
        localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(usageRecord));
    }, []);

    const canUse = useCallback((tool: Tool): boolean => {
        return getUsage(tool) < USAGE_LIMIT;
    }, [getUsage]);

    return { getUsage, recordUsage, canUse, USAGE_LIMIT };
};
