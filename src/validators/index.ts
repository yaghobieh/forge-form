import type { ValidatorFn, FieldValue, ValidationResult } from '../types';
import { VALIDATION_MESSAGES, REGEX_PATTERNS } from '../constants';

const createResult = (valid: boolean, message?: string, code?: string): ValidationResult => ({
  valid,
  message: valid ? undefined : message,
  code: valid ? undefined : code,
});

const isEmpty = (value: FieldValue): boolean => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

export const required = (message?: string): ValidatorFn => (value) => {
  const valid = !isEmpty(value);
  return createResult(valid, message ?? VALIDATION_MESSAGES.required, 'required');
};

export const email = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const valid = typeof value === 'string' && REGEX_PATTERNS.email.test(value);
  return createResult(valid, message ?? VALIDATION_MESSAGES.email, 'email');
};

export const url = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const valid = typeof value === 'string' && REGEX_PATTERNS.url.test(value);
  return createResult(valid, message ?? VALIDATION_MESSAGES.url, 'url');
};

export const min = (minValue: number, message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const num = typeof value === 'number' ? value : parseFloat(String(value));
  const valid = !isNaN(num) && num >= minValue;
  return createResult(valid, message ?? VALIDATION_MESSAGES.min.replace('{min}', String(minValue)), 'min');
};

export const max = (maxValue: number, message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const num = typeof value === 'number' ? value : parseFloat(String(value));
  const valid = !isNaN(num) && num <= maxValue;
  return createResult(valid, message ?? VALIDATION_MESSAGES.max.replace('{max}', String(maxValue)), 'max');
};

export const minLength = (minLen: number, message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const len = typeof value === 'string' ? value.length : Array.isArray(value) ? value.length : 0;
  const valid = len >= minLen;
  return createResult(valid, message ?? VALIDATION_MESSAGES.minLength.replace('{min}', String(minLen)), 'minLength');
};

export const maxLength = (maxLen: number, message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const len = typeof value === 'string' ? value.length : Array.isArray(value) ? value.length : 0;
  const valid = len <= maxLen;
  return createResult(valid, message ?? VALIDATION_MESSAGES.maxLength.replace('{max}', String(maxLen)), 'maxLength');
};

export const pattern = (regex: RegExp, message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const valid = typeof value === 'string' && regex.test(value);
  return createResult(valid, message ?? VALIDATION_MESSAGES.pattern, 'pattern');
};

export const number = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const num = typeof value === 'number' ? value : parseFloat(String(value));
  const valid = !isNaN(num) && isFinite(num);
  return createResult(valid, message ?? VALIDATION_MESSAGES.number, 'number');
};

export const integer = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const num = typeof value === 'number' ? value : parseFloat(String(value));
  const valid = !isNaN(num) && Number.isInteger(num);
  return createResult(valid, message ?? VALIDATION_MESSAGES.integer, 'integer');
};

export const positive = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const num = typeof value === 'number' ? value : parseFloat(String(value));
  const valid = !isNaN(num) && num > 0;
  return createResult(valid, message ?? VALIDATION_MESSAGES.positive, 'positive');
};

export const phone = (message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const valid = typeof value === 'string' && REGEX_PATTERNS.phone.test(value);
  return createResult(valid, message ?? VALIDATION_MESSAGES.phone, 'phone');
};

export const match = (fieldName: string, message?: string): ValidatorFn => (value, formValues) => {
  if (isEmpty(value)) return createResult(true);
  const otherValue = formValues?.[fieldName];
  const valid = value === otherValue;
  return createResult(valid, message ?? VALIDATION_MESSAGES.match, 'match');
};

export const oneOf = <T extends FieldValue>(allowedValues: T[], message?: string): ValidatorFn => (value) => {
  if (isEmpty(value)) return createResult(true);
  const valid = allowedValues.includes(value as T);
  return createResult(valid, message ?? `Must be one of: ${allowedValues.join(', ')}`, 'oneOf');
};

export const custom = <T = FieldValue>(
  fn: (value: T, formValues?: Record<string, FieldValue>) => boolean | Promise<boolean>,
  message?: string
): ValidatorFn => async (value, formValues) => {
  if (isEmpty(value)) return createResult(true);
  const valid = await fn(value as T, formValues);
  return createResult(valid, message ?? VALIDATION_MESSAGES.custom, 'custom');
};

export const compose = (...validators: ValidatorFn[]): ValidatorFn => async (value, formValues) => {
  for (const validator of validators) {
    const result = await validator(value, formValues);
    if (!result.valid) return result;
  }
  return createResult(true);
};

export const when = (
  condition: (value: FieldValue, formValues?: Record<string, FieldValue>) => boolean,
  validator: ValidatorFn
): ValidatorFn => async (value, formValues) => {
  if (!condition(value, formValues)) return createResult(true);
  return validator(value, formValues);
};

export const Validators = {
  required,
  email,
  url,
  min,
  max,
  minLength,
  maxLength,
  pattern,
  number,
  integer,
  positive,
  phone,
  match,
  oneOf,
  custom,
  compose,
  when,
};

export default Validators;

