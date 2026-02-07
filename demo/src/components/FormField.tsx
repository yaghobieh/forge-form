import type { UseFieldReturn } from '@forgedevstack/forge-form';

type FormFieldProps = {
  label: string;
  field: UseFieldReturn;
  type?: string;
  placeholder?: string;
  className?: string;
};

export const FormField = ({ label, field, type = 'text', placeholder, className = '' }: FormFieldProps) => {
  const { field: fieldState, inputProps } = field;
  const showError = fieldState.touched && !fieldState.valid;
  const showSuccess = fieldState.touched && fieldState.valid && fieldState.dirty;

  return (
    <div className={className}>
      <label className="label">{label}</label>
      <div className="field-wrapper">
        <input
          {...inputProps}
          type={type}
          placeholder={placeholder}
          className={`input-field ${showError ? 'error shake' : ''} ${showSuccess ? 'success' : ''}`}
        />
        {showSuccess && (
          <span className="field-status text-emerald-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </span>
        )}
        {showError && (
          <span className="field-status text-red-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </span>
        )}
      </div>
      {showError && fieldState.errors[0] && (
        <p className="error-message fade-in">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {fieldState.errors[0].message}
        </p>
      )}
    </div>
  );
};

