import { useForm, useField, Validators } from '@forgedevstack/forge-form';
import { FormField } from './FormField';
import { SelectField } from './SelectField';
import { CheckboxField } from './CheckboxField';

export const RegistrationForm = () => {
  const { form, handleSubmit, handleReset } = useForm();

  const firstName = useField('firstName', {
    validators: [Validators.required('First name is required'), Validators.minLength(2, 'At least 2 characters')],
  });

  const lastName = useField('lastName', {
    validators: [Validators.required('Last name is required')],
  });

  const email = useField('email', {
    validators: [Validators.required('Email is required'), Validators.email('Please enter a valid email')],
  });

  const password = useField('password', {
    validators: [
      Validators.required('Password is required'),
      Validators.minLength(8, 'At least 8 characters'),
      Validators.pattern(/[A-Z]/, 'Must contain uppercase letter'),
      Validators.pattern(/[0-9]/, 'Must contain a number'),
    ],
  });

  const confirmPassword = useField('confirmPassword', {
    validators: [Validators.required('Please confirm password'), Validators.match('password', 'Passwords do not match')],
  });

  const phone = useField('phone', {
    validators: [Validators.phone('Please enter a valid phone number')],
  });

  const website = useField('website', {
    validators: [Validators.url('Please enter a valid URL')],
  });

  const age = useField('age', {
    validators: [
      Validators.required('Age is required'),
      Validators.number('Must be a number'),
      Validators.min(18, 'Must be at least 18'),
      Validators.max(120, 'Must be at most 120'),
    ],
  });

  const role = useField('role', {
    validators: [Validators.required('Please select a role')],
  });

  const terms = useField('terms', {
    validators: [Validators.required('You must accept the terms')],
  });

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <FormField label="First Name" field={firstName} placeholder="John" />
        <FormField label="Last Name" field={lastName} placeholder="Doe" />
      </div>

      <FormField label="Email" field={email} type="email" placeholder="john@example.com" className="mb-4" />

      <div className="grid grid-cols-2 gap-4 mb-4">
        <FormField label="Password" field={password} type="password" placeholder="••••••••" />
        <FormField label="Confirm Password" field={confirmPassword} type="password" placeholder="••••••••" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <FormField label="Phone (optional)" field={phone} type="tel" placeholder="+1 234 567 8900" />
        <FormField label="Website (optional)" field={website} type="url" placeholder="https://example.com" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <FormField label="Age" field={age} type="number" placeholder="25" />
        <SelectField
          label="Role"
          field={role}
          options={[
            { value: '', label: 'Select a role...' },
            { value: 'admin', label: 'Admin' },
            { value: 'user', label: 'User' },
            { value: 'guest', label: 'Guest' },
          ]}
        />
      </div>

      <CheckboxField label="I accept the terms and conditions" field={terms} className="mb-6" />

      <div className="flex gap-4">
        <button type="submit" disabled={form.submitting || !form.valid} className="btn-primary flex-1">
          {form.submitting ? 'Submitting...' : 'Register'}
        </button>
        <button type="button" onClick={handleReset} className="btn-secondary">
          Reset
        </button>
      </div>

      {form.submitted && (
        <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm fade-in">
          Form submitted successfully!
        </div>
      )}
    </form>
  );
};

