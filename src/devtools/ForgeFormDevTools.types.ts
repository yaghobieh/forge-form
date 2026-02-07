import type { FormState } from '../types';

export type FormStoreApi = {
  getState: () => FormState;
  subscribe: (fn: () => void) => () => void;
  id: string;
  name: string;
};

export type LogLevel = 'all' | 'error' | 'warn' | 'info' | 'debug';

export type DevToolsLogEntry = {
  id: string;
  timestamp: number;
  type: 'register' | 'unregister' | 'change' | 'blur' | 'validate' | 'submit' | 'reset' | 'error' | 'api';
  level: LogLevel;
  formId: string;
  fieldName?: string;
  message?: string;
  data?: unknown;
  api?: {
    url: string;
    method: string;
    status?: number;
    duration?: number;
    error?: string;
  };
};

export type DevToolsTab = 'fields' | 'logs' | 'cache';

export type CachedFormEntry = {
  formId: string;
  persistKey: string;
  values: Record<string, unknown>;
  size: number;
  lastUpdated: number;
};

export type DevToolsPosition = 'right' | 'left' | 'bottom';

export type ForgeFormDevToolsConfig = {
  enabled?: boolean;
  position?: DevToolsPosition;
  defaultOpen?: boolean;
  logLevel?: LogLevel;
  maxLogs?: number;
  persistCache?: boolean;
  panelWidth?: number;
  showConsoleLog?: boolean;
};

export type DevToolsState = {
  forms: Record<string, FormState>;
  logs: DevToolsLogEntry[];
  selectedFormId: string | null;
  selectedFieldName: string | null;
  activeTab: DevToolsTab;
  logLevel: LogLevel;
  isOpen: boolean;
};
