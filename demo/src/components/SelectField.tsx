import type { UseFieldReturn } from '@forgedevstack/forge-form';

type Option = {
  value: string;
  label: string;
};

type SelectFieldProps = {
  label: string;
  field: UseFieldReturn;
  options: Option[];
  className?: string;
};

export const SelectField = ({ label, field, options, className = '' }: SelectFieldProps) => {
  const { field: fieldState, inputProps } = field;
  const showError = fieldState.touched && !fieldState.valid;
  const showSuccess = fieldState.touched && fieldState.valid && fieldState.dirty;

  return (
    <div className={className}>
      <label className="label">{label}</label>
      <div className="field-wrapper">
        <select
          {...inputProps}
          className={`input-field appearance-none cursor-pointer ${showError ? 'error shake' : ''} ${showSuccess ? 'success' : ''}`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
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

