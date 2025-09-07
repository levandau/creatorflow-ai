
const API_KEYS_KEY = 'creatorflow-api-keys';
const LAST_USED_INDEX_KEY = 'creatorflow-api-key-index';

/**
 * Saves a list of API keys from a string (e.g., from a textarea) to local storage.
 * @param keysString A string containing API keys, separated by newlines.
 */
export const saveApiKeys = (keysString: string): void => {
    const keys = keysString.split('\n').map(k => k.trim()).filter(k => k);
    localStorage.setItem(API_KEYS_KEY, JSON.stringify(keys));
    // Reset index whenever keys are updated to start rotation from the beginning.
    localStorage.setItem(LAST_USED_INDEX_KEY, '0');
};

/**
 * Retrieves the list of saved API keys.
 * @returns An array of API key strings.
 */
export const getApiKeys = (): string[] => {
    const keysJson = localStorage.getItem(API_KEYS_KEY);
    return keysJson ? JSON.parse(keysJson) : [];
};

/**
 * Retrieves the next API key from the list in a round-robin fashion.
 * @returns The next API key string, or null if no keys are configured.
 */
export const getNextApiKey = (): string | null => {
    const keys = getApiKeys();
    if (keys.length === 0) {
        return null;
    }

    const lastIndexStr = localStorage.getItem(LAST_USED_INDEX_KEY) || '-1';
    let lastIndex = parseInt(lastIndexStr, 10);
    
    // Increment index and loop back to the start if at the end of the array
    const nextIndex = (lastIndex + 1) % keys.length;
    
    localStorage.setItem(LAST_USED_INDEX_KEY, nextIndex.toString());
    
    return keys[nextIndex];
};
