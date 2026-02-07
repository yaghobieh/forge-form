import { Button, Flex, Box, Typography } from '@forgedevstack/bear';
import { useForm, useField, Validators } from '@forgedevstack/forge-form';

export const LoginForm = () => {
  const { handleSubmit, form } = useForm();

  const email = useField('email', {
    validators: [
      Validators.required('Email is required'),
      Validators.email('Invalid email'),
    ],
  });

  const password = useField('password', {
    validators: [
      Validators.required('Password is required'),
      Validators.minLength(6, 'Password must be at least 6 characters'),
    ],
  });

  const remember = useField('remember');

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" gap={16}>
        <Box>
          <label className="text-sm text-zinc-400 mb-1 block">Email</label>
          <input
            {...email.inputProps}
            type="email"
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none"
            placeholder="you@example.com"
          />
          {email.field.touched && email.field.errors[0] && (
            <Typography variant="caption" className="!text-red-400 mt-1">
              {email.field.errors[0].message}
            </Typography>
          )}
        </Box>

        <Box>
          <label className="text-sm text-zinc-400 mb-1 block">Password</label>
          <input
            {...password.inputProps}
            type="password"
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none"
            placeholder="••••••••"
          />
          {password.field.touched && password.field.errors[0] && (
            <Typography variant="caption" className="!text-red-400 mt-1">
              {password.field.errors[0].message}
            </Typography>
          )}
        </Box>

        <Flex align="center" gap={8}>
          <input
            type="checkbox"
            id="remember"
            checked={Boolean(remember.field.value)}
            onChange={(e) => remember.actions.setValue(e.target.checked)}
            className="w-4 h-4 accent-emerald-500"
          />
          <label htmlFor="remember" className="text-sm text-zinc-400 cursor-pointer">
            Remember me
          </label>
        </Flex>

        <Button
          type="submit"
          variant="primary"
          disabled={form.submitting || !form.valid}
          className="w-full"
        >
          {form.submitting ? 'Signing in...' : 'Sign In'}
        </Button>

        <Typography variant="caption" className="text-center !text-zinc-500">
          Forgot password? <a href="#" className="text-emerald-400 hover:underline">Reset it</a>
        </Typography>
      </Flex>
    </form>
  );
};
