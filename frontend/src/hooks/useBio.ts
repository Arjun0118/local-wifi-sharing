import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'wts_bio';
const EVENT_NAME = 'wts:bio-change';

function readStored(): string {
  return localStorage.getItem(STORAGE_KEY) ?? '';
}

export function useBio() {
  const [bio, setBioState] = useState<string>(readStored);

  useEffect(() => {
    const onChange = () => setBioState(readStored());
    window.addEventListener(EVENT_NAME, onChange);
    return () => window.removeEventListener(EVENT_NAME, onChange);
  }, []);

  const setBio = useCallback((next: string) => {
    const trimmed = next.trim().slice(0, 140);
    localStorage.setItem(STORAGE_KEY, trimmed);
    setBioState(trimmed);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { bio, setBio };
}
