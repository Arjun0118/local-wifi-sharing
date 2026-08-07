import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'wts_display_name';
const EVENT_NAME = 'wts:display-name-change';

function readStored(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

export function useDisplayName() {
  const [displayName, setDisplayNameState] = useState<string | null>(readStored);

  useEffect(() => {
    const onChange = () => setDisplayNameState(readStored());
    window.addEventListener(EVENT_NAME, onChange);
    return () => window.removeEventListener(EVENT_NAME, onChange);
  }, []);

  const setDisplayName = useCallback((name: string) => {
    const trimmed = name.trim().slice(0, 30);
    if (!trimmed) return;
    localStorage.setItem(STORAGE_KEY, trimmed);
    setDisplayNameState(trimmed);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  const clearDisplayName = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setDisplayNameState(null);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { displayName, setDisplayName, clearDisplayName };
}
