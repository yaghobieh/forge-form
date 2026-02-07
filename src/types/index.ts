export type FieldValuePrimitive = string | number | boolean | Date | null | undefined;
export type FieldValue = FieldValuePrimitive | FieldValuePrimitive[] | Record<string, FieldValuePrimitive>;

export type ValidationResult = {
  valid: boolean;
  message?: string;
  code?: string;
};

export type ValidatorFn<T = FieldValue> = (value: T, formValues?: FormValues) => ValidationResult | Promise<ValidationResult>;

export type FieldState = {
  name: string;
  value: FieldValue;
  initialValue: FieldValue;
  touched: boolean;
  dirty: boolean;
  valid: boolean;
  validating: boolean;
  errors: ValidationResult[];
  validators: ValidatorFn[];
};

export type FormValues = Record<string, FieldValue>;

export type FormState = {
  values: FormValues;
  initialValues: FormValues;
  fields: Record<string, FieldState>;
  touched: boolean;
  dirty: boolean;
  valid: boolean;
  validating: boolean;
  submitting: boolean;
  submitted: boolean;
  submitCount: number;
  errors: Record<string, ValidationResult[]>;
};

export type FieldConfig = {
  name: string;
  initialValue?: FieldValue;
  validators?: ValidatorFn[];
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  required?: boolean;
  disabled?: boolean;
};

export type SubmitApiConfig = {
  url: string;
  method?: 'POST' | 'PUT' | 'PATCH';
  headers?: Record<string, string>;
  transformPayload?: (values: FormValues) => unknown;
  onSuccess?: (response: unknown, values: FormValues) => void;
  onApiError?: (error: unknown, values: FormValues) => void;
  retries?: number;
  retryDelay?: number;
};

export type SubmitApiConfigOrFn = SubmitApiConfig | ((values: FormValues) => SubmitApiConfig);

export type FormConfig = {
  name?: string;
  initialValues?: FormValues;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  validateOnSubmit?: boolean;
  persistValues?: boolean;
  persistKey?: string;
  submitApi?: SubmitApiConfigOrFn;
  clearCacheOnSubmit?: boolean;
  showDevToolsLog?: boolean;
  onSubmit?: (values: FormValues) => void | Promise<void>;
  onError?: (errors: Record<string, ValidationResult[]>) => void;
  onReset?: () => void;
};

export type FieldActions = {
  setValue: (value: FieldValue) => void;
  setTouched: (touched: boolean) => void;
  setError: (error: ValidationResult) => void;
  clearErrors: () => void;
  validate: () => Promise<boolean>;
  reset: () => void;
};

export type FormActions = {
  setFieldValue: (name: string, value: FieldValue) => void;
  setFieldTouched: (name: string, touched: boolean) => void;
  setFieldError: (name: string, error: ValidationResult) => void;
  setValues: (values: Partial<FormValues>) => void;
  setErrors: (errors: Record<string, ValidationResult[]>) => void;
  validateField: (name: string) => Promise<boolean>;
  validateForm: () => Promise<boolean>;
  submit: () => Promise<void>;
  reset: () => void;
  registerField: (config: FieldConfig) => void;
  unregisterField: (name: string) => void;
};

export type FormInstance = FormState & FormActions;

export type UseFormReturn = {
  form: FormInstance;
  handleSubmit: (e?: React.FormEvent) => Promise<void>;
  handleReset: () => void;
};

export type UseFieldReturn = {
  field: FieldState;
  actions: FieldActions;
  inputProps: {
    name: string;
    value: string | number | readonly string[] | undefined;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    onBlur: () => void;
    disabled?: boolean;
  };
};

export type DevToolsState = {
  forms: Record<string, FormState>;
  logs: DevToolsLogEntry[];
  selectedFormId: string | null;
  selectedFieldName: string | null;
};

export type DevToolsLogEntry = {
  id: string;
  timestamp: number;
  type: 'register' | 'unregister' | 'change' | 'blur' | 'validate' | 'submit' | 'reset' | 'error';
  formId: string;
  fieldName?: string;
  data?: unknown;
};

export type DevToolsConfig = {
  enabled?: boolean;
  position?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  maxLogs?: number;
};

