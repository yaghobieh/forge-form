import type { FormState } from '../types';
import type { LogLevel, DevToolsLogEntry } from './ForgeFormDevTools.types';
import { STORAGE_KEYS, LOG_LEVELS } from './ForgeFormDevTools.const';

export const generateId = (): string => Math.random().toString(36).substring(2, 11);

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

export const shouldShowLog = (logLevel: LogLevel, entryLevel: LogLevel): boolean => {
  return LOG_LEVELS[entryLevel] >= LOG_LEVELS[logLevel];
};

export const saveToStorage = <T>(key: string, data: T): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  } catch {
    // Storage not available
  }
};

export const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(key);
      if (stored) {
        return JSON.parse(stored) as T;
      }
    }
  } catch {
    // Storage not available
  }
  return fallback;
};

export const saveFormCache = (formId: string, values: Record<string, unknown>): void => {
  const cache = loadFromStorage<Record<string, Record<string, unknown>>>(STORAGE_KEYS.FORM_CACHE, {});
  cache[formId] = values;
  saveToStorage(STORAGE_KEYS.FORM_CACHE, cache);
};

export const loadFormCache = (formId: string): Record<string, unknown> | null => {
  const cache = loadFromStorage<Record<string, Record<string, unknown>>>(STORAGE_KEYS.FORM_CACHE, {});
  return cache[formId] || null;
};

export const clearFormCache = (formId?: string): void => {
  if (formId) {
    const cache = loadFromStorage<Record<string, Record<string, unknown>>>(STORAGE_KEYS.FORM_CACHE, {});
    delete cache[formId];
    saveToStorage(STORAGE_KEYS.FORM_CACHE, cache);
  } else {
    saveToStorage(STORAGE_KEYS.FORM_CACHE, {});
  }
};

export const getAllCachedForms = (): Array<{
  persistKey: string;
  values: Record<string, unknown>;
  size: number;
  lastUpdated: number;
}> => {
  const cache = loadFromStorage<Record<string, { values: Record<string, unknown>; lastUpdated?: number }>>(
    STORAGE_KEYS.FORM_CACHE,
    {}
  );
  
  return Object.entries(cache).map(([persistKey, data]) => {
    const values = typeof data === 'object' && data !== null && 'values' in data ? data.values : data;
    const jsonStr = JSON.stringify(values);
    return {
      persistKey,
      values: values as Record<string, unknown>,
      size: new Blob([jsonStr]).size,
      lastUpdated: (data as any)?.lastUpdated || Date.now(),
    };
  });
};

export const getCacheTotalSize = (): number => {
  const cache = loadFromStorage<Record<string, unknown>>(STORAGE_KEYS.FORM_CACHE, {});
  return new Blob([JSON.stringify(cache)]).size;
};

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const getFormStores = (): Map<string, { getState: () => FormState; subscribe: (fn: () => void) => () => void; id: string; name: string }> | null => {
  if (typeof window !== 'undefined') {
    return (window as any).__FORGE_FORM_STORES__ || null;
  }
  return null;
};

export const createLogEntry = (
  type: DevToolsLogEntry['type'],
  formId: string,
  fieldName?: string,
  data?: unknown,
  message?: string
): DevToolsLogEntry => ({
  id: generateId(),
  timestamp: Date.now(),
  type,
  level: type === 'error' ? 'error' : type === 'validate' ? 'warn' : 'info',
  formId,
  fieldName,
  data,
  message,
});
