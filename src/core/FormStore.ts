import type {
  FormState,
  FormConfig,
  FormValues,
  FieldConfig,
  FieldState,
  ValidationResult,
  FieldValue,
  DevToolsLogEntry,
} from '../types';
import { DEFAULT_FORM_CONFIG, DEFAULT_SUBMIT_API, LOG_TYPES } from '../constants';

type Listener = () => void;
type DevToolsCallback = (log: DevToolsLogEntry) => void;

const generateId = (): string => Math.random().toString(36).substring(2, 11);

const STORAGE_KEY = 'forge-form:cache';

type CacheEntry = {
  values: FormValues;
  lastUpdated: number;
};

const loadCache = (): Record<string, CacheEntry> => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) return JSON.parse(cached);
    }
  } catch {}
  return {};
};

const saveCache = (cache: Record<string, CacheEntry>): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    }
  } catch {}
};

const loadCachedValues = (key: string): FormValues | null => {
  const cache = loadCache();
  return cache[key]?.values || null;
};

const saveCachedValues = (key: string, values: FormValues): void => {
  const cache = loadCache();
  cache[key] = { values, lastUpdated: Date.now() };
  saveCache(cache);
};

const clearCachedValues = (key: string): void => {
  const cache = loadCache();
  delete cache[key];
  saveCache(cache);
};

export const clearAllFormCache = (): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {}
};

export const clearFormCacheByKey = (persistKey: string): void => {
  clearCachedValues(persistKey);
};

type RequiredFormConfig = Required<Omit<FormConfig, 'submitApi'>> & Pick<FormConfig, 'submitApi'>;

export class FormStore {
  private state: FormState;
  private config: RequiredFormConfig;
  private listeners: Set<Listener> = new Set();
  private devToolsCallback: DevToolsCallback | null = null;
  public readonly id: string;
  public readonly name: string;

  constructor(config: FormConfig = {}) {
    this.id = generateId();
    this.name = config.name ?? this.id;
    
    const persistKey = config.persistKey ?? this.id;
    const shouldPersist = config.persistValues ?? false;
    const cachedValues = shouldPersist ? loadCachedValues(persistKey) : null;
    
    this.config = {
      ...DEFAULT_FORM_CONFIG,
      name: this.name,
      initialValues: config.initialValues ?? {},
      persistValues: shouldPersist,
      persistKey,
      submitApi: config.submitApi,
      clearCacheOnSubmit: config.clearCacheOnSubmit ?? DEFAULT_FORM_CONFIG.clearCacheOnSubmit,
      showDevToolsLog: config.showDevToolsLog ?? true,
      onSubmit: config.onSubmit ?? (() => {}),
      onError: config.onError ?? (() => {}),
      onReset: config.onReset ?? (() => {}),
      validateOnChange: config.validateOnChange ?? DEFAULT_FORM_CONFIG.validateOnChange,
      validateOnBlur: config.validateOnBlur ?? DEFAULT_FORM_CONFIG.validateOnBlur,
      validateOnSubmit: config.validateOnSubmit ?? DEFAULT_FORM_CONFIG.validateOnSubmit,
    };

    const initialValues = cachedValues ?? this.config.initialValues;

    this.state = {
      values: { ...initialValues },
      initialValues: { ...this.config.initialValues },
      fields: {},
      touched: false,
      dirty: cachedValues !== null,
      valid: true,
      validating: false,
      submitting: false,
      submitted: false,
      submitCount: 0,
      errors: {},
    };

    this.registerForDevTools();
  }

  private registerForDevTools(): void {
    if (typeof window !== 'undefined') {
      if (!(window as any).__FORGE_FORM_STORES__) {
        (window as any).__FORGE_FORM_STORES__ = new Map();
      }
      (window as any).__FORGE_FORM_STORES__.set(this.id, {
        getState: () => this.getState(),
        subscribe: (fn: Listener) => this.subscribe(fn),
        id: this.id,
        name: this.name,
      });
    }
  }

  public destroy(): void {
    if (typeof window !== 'undefined' && (window as any).__FORGE_FORM_STORES__) {
      (window as any).__FORGE_FORM_STORES__.delete(this.id);
    }
  }

  getState(): FormState {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  setDevToolsCallback(callback: DevToolsCallback | null): void {
    this.devToolsCallback = callback;
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  private log(type: DevToolsLogEntry['type'], fieldName?: string, data?: unknown): void {
    if (!this.devToolsCallback) return;
    this.devToolsCallback({
      id: generateId(),
      timestamp: Date.now(),
      type,
      formId: this.id,
      fieldName,
      data,
    });
  }

  private updateState(updates: Partial<FormState>): void {
    this.state = { ...this.state, ...updates };
    this.notify();
  }

  private updateFieldState(name: string, updates: Partial<FieldState>): void {
    const field = this.state.fields[name];
    if (!field) return;

    this.state = {
      ...this.state,
      fields: {
        ...this.state.fields,
        [name]: { ...field, ...updates },
      },
    };
    this.notify();
  }

  registerField(config: FieldConfig): void {
    const { name, initialValue, validators = [], ...rest } = config;
    const value = this.state.values[name] ?? initialValue ?? '';

    const fieldState: FieldState = {
      name,
      value,
      initialValue: value,
      touched: false,
      dirty: false,
      valid: true,
      validating: false,
      errors: [],
      validators,
    };

    this.state = {
      ...this.state,
      values: { ...this.state.values, [name]: value },
      fields: { ...this.state.fields, [name]: fieldState },
    };

    this.log(LOG_TYPES.register, name, { ...rest });
    this.notify();
  }

  unregisterField(name: string): void {
    const { [name]: _, ...remainingFields } = this.state.fields;
    const { [name]: __, ...remainingValues } = this.state.values;
    const { [name]: ___, ...remainingErrors } = this.state.errors;

    this.state = {
      ...this.state,
      fields: remainingFields,
      values: remainingValues,
      errors: remainingErrors,
    };

    this.log(LOG_TYPES.unregister, name);
    this.notify();
  }

  setFieldValue(name: string, value: FieldValue): void {
    const field = this.state.fields[name];
    if (!field) return;

    const dirty = value !== field.initialValue;

    this.state = {
      ...this.state,
      values: { ...this.state.values, [name]: value },
      fields: {
        ...this.state.fields,
        [name]: { ...field, value, dirty },
      },
      dirty: dirty || Object.values(this.state.fields).some((f) => f.name !== name && f.dirty),
    };

    this.log(LOG_TYPES.change, name, { value });

    if (this.config.validateOnChange) {
      this.validateField(name);
    }

    this.persistValues();
    this.notify();
  }

  private persistValues(): void {
    if (this.config.persistValues) {
      saveCachedValues(this.config.persistKey, this.state.values);
    }
  }

  public clearPersistedValues(): void {
    clearCachedValues(this.config.persistKey);
  }

  setFieldTouched(name: string, touched: boolean): void {
    const field = this.state.fields[name];
    if (!field) return;

    this.updateFieldState(name, { touched });

    if (touched) {
      this.updateState({ touched: true });
      this.log(LOG_TYPES.blur, name);

      if (this.config.validateOnBlur) {
        this.validateField(name);
      }
    }
  }

  setFieldError(name: string, error: ValidationResult): void {
    const field = this.state.fields[name];
    if (!field) return;

    const errors = error.valid ? [] : [error];
    this.updateFieldState(name, { errors, valid: error.valid });

    this.state = {
      ...this.state,
      errors: error.valid
        ? (() => {
            const { [name]: _, ...rest } = this.state.errors;
            return rest;
          })()
        : { ...this.state.errors, [name]: errors },
    };

    this.updateFormValidity();
    this.notify();
  }

  clearFieldErrors(name: string): void {
    const field = this.state.fields[name];
    if (!field) return;

    this.updateFieldState(name, { errors: [], valid: true });

    const { [name]: _, ...remainingErrors } = this.state.errors;
    this.state = { ...this.state, errors: remainingErrors };

    this.updateFormValidity();
    this.notify();
  }

  async validateField(name: string): Promise<boolean> {
    const field = this.state.fields[name];
    if (!field) return true;

    this.updateFieldState(name, { validating: true });

    const errors: ValidationResult[] = [];

    for (const validator of field.validators) {
      try {
        const result = await validator(field.value, this.state.values);
        if (!result.valid) {
          errors.push(result);
        }
      } catch {
        errors.push({ valid: false, message: 'Validation error', code: 'error' });
      }
    }

    const valid = errors.length === 0;

    this.state = {
      ...this.state,
      fields: {
        ...this.state.fields,
        [name]: { ...field, errors, valid, validating: false },
      },
      errors: valid
        ? (() => {
            const { [name]: _, ...rest } = this.state.errors;
            return rest;
          })()
        : { ...this.state.errors, [name]: errors },
    };

    this.log(LOG_TYPES.validate, name, { valid, errors });
    this.updateFormValidity();
    this.notify();

    return valid;
  }

  async validateForm(): Promise<boolean> {
    this.updateState({ validating: true });

    const fieldNames = Object.keys(this.state.fields);
    const results = await Promise.all(fieldNames.map((name) => this.validateField(name)));

    const valid = results.every(Boolean);
    this.updateState({ validating: false, valid });

    return valid;
  }

  private updateFormValidity(): void {
    const valid = Object.values(this.state.fields).every((field) => field.valid);
    this.state = { ...this.state, valid };
  }

  async submit(): Promise<void> {
    this.updateState({ submitting: true, submitCount: this.state.submitCount + 1 });

    let valid = true;
    if (this.config.validateOnSubmit) {
      valid = await this.validateForm();
    }

    if (valid) {
      try {
        if (this.config.submitApi) {
          await this.submitToApi();
        }
        
        await this.config.onSubmit(this.state.values);
        
        if (this.config.clearCacheOnSubmit && this.config.persistValues) {
          this.clearPersistedValues();
        }
        
        this.updateState({ submitted: true, submitting: false });
        this.log(LOG_TYPES.submit, undefined, { values: this.state.values });
      } catch (error) {
        this.updateState({ submitting: false });
        this.log(LOG_TYPES.error, undefined, { error });
      }
    } else {
      this.config.onError(this.state.errors);
      this.updateState({ submitting: false });
      this.log(LOG_TYPES.error, undefined, { errors: this.state.errors });
    }
  }

  private async submitToApi(attempt = 0): Promise<void> {
    const configOrFn = this.config.submitApi;
    if (!configOrFn) return;

    const apiConfig = typeof configOrFn === 'function' 
      ? configOrFn(this.state.values) 
      : configOrFn;

    const { url, method, headers, transformPayload, onSuccess, onApiError, retries, retryDelay } = {
      ...DEFAULT_SUBMIT_API,
      ...apiConfig,
    };

    const payload = transformPayload ? transformPayload(this.state.values) : this.state.values;

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json().catch(() => null);
      onSuccess?.(data, this.state.values);
      this.log(LOG_TYPES.submit, undefined, { api: true, url, response: data });
    } catch (error) {
      if (attempt < (retries ?? 0)) {
        await new Promise((resolve) => setTimeout(resolve, retryDelay));
        return this.submitToApi(attempt + 1);
      }
      
      onApiError?.(error, this.state.values);
      this.log(LOG_TYPES.error, undefined, { api: true, url, error: String(error) });
      throw error;
    }
  }

  reset(): void {
    const resetFields: Record<string, FieldState> = {};

    for (const [name, field] of Object.entries(this.state.fields)) {
      resetFields[name] = {
        ...field,
        value: field.initialValue,
        touched: false,
        dirty: false,
        valid: true,
        validating: false,
        errors: [],
      };
    }

    this.state = {
      ...this.state,
      values: { ...this.state.initialValues },
      fields: resetFields,
      touched: false,
      dirty: false,
      valid: true,
      validating: false,
      submitting: false,
      submitted: false,
      errors: {},
    };

    this.config.onReset();
    this.clearPersistedValues();
    this.log(LOG_TYPES.reset);
    this.notify();
  }

  setValues(values: Partial<FormValues>): void {
    for (const [name, value] of Object.entries(values)) {
      if (this.state.fields[name]) {
        this.setFieldValue(name, value);
      }
    }
  }

  setErrors(errors: Record<string, ValidationResult[]>): void {
    for (const [name, fieldErrors] of Object.entries(errors)) {
      const field = this.state.fields[name];
      if (field) {
        this.updateFieldState(name, { errors: fieldErrors, valid: fieldErrors.length === 0 });
      }
    }

    this.state = { ...this.state, errors };
    this.updateFormValidity();
    this.notify();
  }
}

