import { useEffect, useCallback, useMemo } from 'react';
import { useFormStore, useFormState } from './FormContext';
import type { UseFieldReturn, FieldConfig, FieldValue, ValidationResult } from '../../types';

export type UseFieldOptions = Omit<FieldConfig, 'name'>;

export const useField = (name: string, options: UseFieldOptions = {}): UseFieldReturn => {
  const store = useFormStore();
  const state = useFormState();

  useEffect(() => {
    store.registerField({ name, ...options });
    return () => store.unregisterField(name);
  }, [store, name]);

  const field = state.fields[name] ?? {
    name,
    value: options.initialValue ?? '',
    initialValue: options.initialValue ?? '',
    touched: false,
    dirty: false,
    valid: true,
    validating: false,
    errors: [],
    validators: options.validators ?? [],
  };

  const setValue = useCallback(
    (value: FieldValue) => {
      store.setFieldValue(name, value);
    },
    [store, name]
  );

  const setTouched = useCallback(
    (touched: boolean) => {
      store.setFieldTouched(name, touched);
    },
    [store, name]
  );

  const setError = useCallback(
    (error: ValidationResult) => {
      store.setFieldError(name, error);
    },
    [store, name]
  );

  const clearErrors = useCallback(() => {
    store.clearFieldErrors(name);
  }, [store, name]);

  const validate = useCallback(() => store.validateField(name), [store, name]);

  const reset = useCallback(() => {
    store.setFieldValue(name, field.initialValue);
    store.clearFieldErrors(name);
    store.setFieldTouched(name, false);
  }, [store, name, field.initialValue]);

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { type, value } = e.target;
      const inputElement = e.target as HTMLInputElement;

      let fieldValue: FieldValue = value;

      if (type === 'checkbox') {
        fieldValue = inputElement.checked;
      } else if (type === 'number') {
        fieldValue = value === '' ? '' : parseFloat(value);
      } else if (type === 'file') {
        fieldValue = inputElement.files?.[0]?.name ?? '';
      }

      store.setFieldValue(name, fieldValue);
    },
    [store, name]
  );

  const onBlur = useCallback(() => {
    store.setFieldTouched(name, true);
  }, [store, name]);

  const inputProps = useMemo(
    () => ({
      name,
      value: field.value as string | number | readonly string[] | undefined,
      onChange,
      onBlur,
      disabled: options.disabled,
    }),
    [name, field.value, onChange, onBlur, options.disabled]
  );

  return {
    field,
    actions: {
      setValue,
      setTouched,
      setError,
      clearErrors,
      validate,
      reset,
    },
    inputProps,
  };
};

