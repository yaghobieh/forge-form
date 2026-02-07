import { useCallback } from 'react';
import { useFormStore, useFormState } from './FormContext';
import type { UseFormReturn, FormValues, FieldValue, ValidationResult, FieldConfig } from '../../types';

export const useForm = (): UseFormReturn => {
  const store = useFormStore();
  const state = useFormState();

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      await store.submit();
    },
    [store]
  );

  const handleReset = useCallback(() => {
    store.reset();
  }, [store]);

  const setFieldValue = useCallback(
    (name: string, value: FieldValue) => {
      store.setFieldValue(name, value);
    },
    [store]
  );

  const setFieldTouched = useCallback(
    (name: string, touched: boolean) => {
      store.setFieldTouched(name, touched);
    },
    [store]
  );

  const setFieldError = useCallback(
    (name: string, error: ValidationResult) => {
      store.setFieldError(name, error);
    },
    [store]
  );

  const setValues = useCallback(
    (values: Partial<FormValues>) => {
      store.setValues(values);
    },
    [store]
  );

  const setErrors = useCallback(
    (errors: Record<string, ValidationResult[]>) => {
      store.setErrors(errors);
    },
    [store]
  );

  const validateField = useCallback(
    (name: string) => store.validateField(name),
    [store]
  );

  const validateForm = useCallback(() => store.validateForm(), [store]);

  const submit = useCallback(() => store.submit(), [store]);

  const reset = useCallback(() => store.reset(), [store]);

  const registerField = useCallback(
    (config: FieldConfig) => {
      store.registerField(config);
    },
    [store]
  );

  const unregisterField = useCallback(
    (name: string) => {
      store.unregisterField(name);
    },
    [store]
  );

  return {
    form: {
      ...state,
      setFieldValue,
      setFieldTouched,
      setFieldError,
      setValues,
      setErrors,
      validateField,
      validateForm,
      submit,
      reset,
      registerField,
      unregisterField,
    },
    handleSubmit,
    handleReset,
  };
};

