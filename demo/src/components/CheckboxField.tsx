import type { UseFieldReturn } from '@forgedevstack/forge-form';

type CheckboxFieldProps = {
  label: string;
  field: UseFieldReturn;
  className?: string;
};

export const CheckboxField = ({ label, field, className = '' }: CheckboxFieldProps) => {
  const { field: fieldState, actions } = field;
  const showError = fieldState.touched && !fieldState.valid;

  const handleChange = () => {
    actions.setValue(!fieldState.value);
  };

  return (
    <div className={className}>
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative mt-0.5">
          <input
            type="checkbox"
            checked={fieldState.value as boolean}
            onChange={handleChange}
            onBlur={() => actions.setTouched(true)}
            className="sr-only"
          />
          <div
            className={`w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${
              fieldState.value
                ? 'bg-emerald-500 border-emerald-500'
                : showError
                ? 'border-red-500'
                : 'border-zinc-600 group-hover:border-zinc-500'
            }`}
          >
            {fieldState.value && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>
        <span className={`text-sm ${showError ? 'text-red-400' : 'text-zinc-300'}`}>{label}</span>
      </label>
      {showError && fieldState.errors[0] && (
        <p className="error-message ml-8 fade-in">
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

