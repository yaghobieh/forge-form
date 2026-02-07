import { useState, useEffect, useCallback, useMemo } from 'react';
import type { FormState } from '../types';
import type { DevToolsState, ForgeFormDevToolsConfig, DevToolsLogEntry, DevToolsTab, LogLevel } from './ForgeFormDevTools.types';
import { DEFAULT_CONFIG, STORAGE_KEYS, NUMBERS } from './ForgeFormDevTools.const';
import { getFormStores, loadFromStorage, saveToStorage, generateId, shouldShowLog, getAllCachedForms, getCacheTotalSize, clearFormCache } from './ForgeFormDevTools.utils';

type CachedFormEntry = {
  persistKey: string;
  values: Record<string, unknown>;
  size: number;
  lastUpdated: number;
};

type FormInfo = {
  id: string;
  name: string;
};

type UseForgeFormDevToolsReturn = {
  state: DevToolsState;
  config: Required<ForgeFormDevToolsConfig>;
  selectedForm: FormState | null;
  filteredLogs: DevToolsLogEntry[];
  formIds: string[];
  formInfos: FormInfo[];
  cachedForms: CachedFormEntry[];
  cacheTotalSize: number;
  actions: {
    setIsOpen: (open: boolean) => void;
    setActiveTab: (tab: DevToolsTab) => void;
    setSelectedFormId: (id: string | null) => void;
    setSelectedFieldName: (name: string | null) => void;
    setLogLevel: (level: LogLevel) => void;
    addLog: (log: Omit<DevToolsLogEntry, 'id' | 'timestamp'>) => void;
    clearLogs: () => void;
    deleteCacheEntry: (persistKey: string) => void;
    clearAllCache: () => void;
    refreshCache: () => void;
  };
};

export const useForgeFormDevTools = (
  props: ForgeFormDevToolsConfig = {}
): UseForgeFormDevToolsReturn => {
  const config = useMemo(() => ({ ...DEFAULT_CONFIG, ...props }), [props]);

  const [state, setState] = useState<DevToolsState>(() => {
    const savedState = loadFromStorage<Partial<DevToolsState>>(STORAGE_KEYS.DEVTOOLS_STATE, {});
    return {
      forms: {},
      logs: [],
      selectedFormId: null,
      selectedFieldName: null,
      activeTab: 'fields',
      logLevel: config.logLevel,
      isOpen: savedState.isOpen ?? config.defaultOpen,
    };
  });

  useEffect(() => {
    const stores = getFormStores();
    if (!stores) return;

    const unsubscribers: (() => void)[] = [];

    const updateForms = () => {
      const newForms: Record<string, FormState> = {};
      stores.forEach((store, id) => {
        newForms[id] = store.getState();
      });
      
      setState((prev) => {
        const ids = Object.keys(newForms);
        return {
          ...prev,
          forms: newForms,
          selectedFormId: prev.selectedFormId && newForms[prev.selectedFormId] 
            ? prev.selectedFormId 
            : ids[0] || null,
        };
      });
    };

    stores.forEach((store) => {
      unsubscribers.push(store.subscribe(updateForms));
    });

    updateForms();

    const interval = setInterval(() => {
      const currentStores = getFormStores();
      if (currentStores && currentStores.size !== stores.size) {
        updateForms();
      }
    }, NUMBERS.POLL_INTERVAL);

    return () => {
      unsubscribers.forEach((unsub) => unsub());
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.DEVTOOLS_STATE, { isOpen: state.isOpen });
  }, [state.isOpen]);

  const setIsOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, isOpen: open }));
  }, []);

  const setActiveTab = useCallback((tab: DevToolsTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  }, []);

  const setSelectedFormId = useCallback((id: string | null) => {
    setState((prev) => ({ ...prev, selectedFormId: id, selectedFieldName: null }));
  }, []);

  const setSelectedFieldName = useCallback((name: string | null) => {
    setState((prev) => ({ ...prev, selectedFieldName: name }));
  }, []);

  const setLogLevel = useCallback((level: LogLevel) => {
    setState((prev) => ({ ...prev, logLevel: level }));
  }, []);

  const addLog = useCallback((log: Omit<DevToolsLogEntry, 'id' | 'timestamp'>) => {
    setState((prev) => ({
      ...prev,
      logs: [
        { ...log, id: generateId(), timestamp: Date.now() },
        ...prev.logs,
      ].slice(0, config.maxLogs),
    }));
  }, [config.maxLogs]);

  const clearLogs = useCallback(() => {
    setState((prev) => ({ ...prev, logs: [] }));
  }, []);

  const [cachedForms, setCachedForms] = useState<CachedFormEntry[]>([]);
  const [cacheTotalSize, setCacheTotalSize] = useState(0);

  const refreshCache = useCallback(() => {
    setCachedForms(getAllCachedForms());
    setCacheTotalSize(getCacheTotalSize());
  }, []);

  useEffect(() => {
    refreshCache();
    const interval = setInterval(refreshCache, NUMBERS.POLL_INTERVAL * 2);
    return () => clearInterval(interval);
  }, [refreshCache]);

  const deleteCacheEntry = useCallback((persistKey: string) => {
    clearFormCache(persistKey);
    refreshCache();
  }, [refreshCache]);

  const clearAllCache = useCallback(() => {
    clearFormCache();
    refreshCache();
  }, [refreshCache]);

  const selectedForm = useMemo(() => {
    return state.selectedFormId ? state.forms[state.selectedFormId] : null;
  }, [state.forms, state.selectedFormId]);

  const filteredLogs = useMemo(() => {
    return state.logs.filter((log) => shouldShowLog(state.logLevel, log.level));
  }, [state.logs, state.logLevel]);

  const formIds = useMemo(() => Object.keys(state.forms), [state.forms]);

  const formInfos = useMemo((): FormInfo[] => {
    const stores = getFormStores();
    if (!stores) return formIds.map(id => ({ id, name: id }));
    
    return formIds.map(id => {
      const store = stores.get(id);
      return {
        id,
        name: store?.name ?? id,
      };
    });
  }, [formIds]);

  return {
    state,
    config,
    selectedForm,
    filteredLogs,
    formIds,
    formInfos,
    cachedForms,
    cacheTotalSize,
    actions: {
      setIsOpen,
      setActiveTab,
      setSelectedFormId,
      setSelectedFieldName,
      setLogLevel,
      addLog,
      clearLogs,
      deleteCacheEntry,
      clearAllCache,
      refreshCache,
    },
  };
};
