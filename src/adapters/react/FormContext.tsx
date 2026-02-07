import { createContext, useContext, useRef, useSyncExternalStore, useCallback } from 'react';
import type { ReactNode } from 'react';
import { FormStore } from '../../core/FormStore';
import type { FormConfig, FormState } from '../../types';

type FormContextValue = {
  store: FormStore;
};

const FormContext = createContext<FormContextValue | null>(null);

export type FormProviderProps = FormConfig & {
  children: ReactNode;
};

export const FormProvider = ({ children, ...config }: FormProviderProps): JSX.Element => {
  const storeRef = useRef<FormStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = new FormStore(config);
  }

  return (
    <FormContext.Provider value={{ store: storeRef.current }}>
      {children}
    </FormContext.Provider>
  );
};

/** @alias FormProvider - Preferred naming for ForgeStack ecosystem */
export const ForgeForm = FormProvider;

export const useFormContext = (): FormContextValue => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};

export const useFormStore = (): FormStore => {
  const { store } = useFormContext();
  return store;
};

export const useFormState = (): FormState => {
  const store = useFormStore();

  const subscribe = useCallback(
    (callback: () => void) => store.subscribe(callback),
    [store]
  );

  const getSnapshot = useCallback(() => store.getState(), [store]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
};

