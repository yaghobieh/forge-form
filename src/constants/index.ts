export const VERSION = '1.0.0';

export const DEFAULT_FORM_CONFIG = {
  name: '',
  validateOnChange: true,
  validateOnBlur: true,
  validateOnSubmit: true,
  persistValues: false,
  persistKey: '',
  clearCacheOnSubmit: true,
  showDevToolsLog: true,
} as const;

export const DEFAULT_SUBMIT_API = {
  method: 'POST' as const,
  retries: 0,
  retryDelay: 1000,
} as const;

export const DEFAULT_FIELD_CONFIG = {
  validateOnChange: true,
  validateOnBlur: true,
  required: false,
  disabled: false,
} as const;

export const DEFAULT_DEVTOOLS_CONFIG = {
  enabled: true,
  position: 'bottom-right' as const,
  maxLogs: 100,
} as const;

export const VALIDATION_MESSAGES = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  url: 'Please enter a valid URL',
  min: 'Value must be at least {min}',
  max: 'Value must be at most {max}',
  minLength: 'Must be at least {min} characters',
  maxLength: 'Must be at most {max} characters',
  pattern: 'Please match the requested format',
  number: 'Please enter a valid number',
  integer: 'Please enter a whole number',
  positive: 'Please enter a positive number',
  date: 'Please enter a valid date',
  phone: 'Please enter a valid phone number',
  match: 'Fields do not match',
  custom: 'Validation failed',
} as const;

export const REGEX_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  url: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
  phone: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  alpha: /^[a-zA-Z]+$/,
  numeric: /^[0-9]+$/,
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
} as const;

export const LOG_TYPES = {
  register: 'register',
  unregister: 'unregister',
  change: 'change',
  blur: 'blur',
  validate: 'validate',
  submit: 'submit',
  reset: 'reset',
  error: 'error',
} as const;

