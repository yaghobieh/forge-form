import { Button, Flex, Box, Typography } from '@forgedevstack/bear';
import { useForm, useField, Validators } from '@forgedevstack/forge-form';

export const ContactForm = () => {
  const { handleSubmit, form } = useForm();

  const name = useField('name', {
    validators: [Validators.required('Name is required')],
  });

  const email = useField('email', {
    validators: [
      Validators.required('Email is required'),
      Validators.email('Invalid email'),
    ],
  });

  const subject = useField('subject', {
    validators: [Validators.required('Subject is required')],
  });

  const message = useField('message', {
    validators: [
      Validators.required('Message is required'),
      Validators.minLength(10, 'Message must be at least 10 characters'),
    ],
  });

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="column" gap={16}>
        <Flex gap={12}>
          <Box className="flex-1">
            <label className="text-sm text-zinc-400 mb-1 block">Name</label>
            <input
              {...name.inputProps}
              className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none"
              placeholder="John Doe"
            />
            {name.field.touched && name.field.errors[0] && (
              <Typography variant="caption" className="!text-red-400 mt-1">
                {name.field.errors[0].message}
              </Typography>
            )}
          </Box>
          <Box className="flex-1">
            <label className="text-sm text-zinc-400 mb-1 block">Email</label>
            <input
              {...email.inputProps}
              type="email"
              className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none"
              placeholder="john@example.com"
            />
            {email.field.touched && email.field.errors[0] && (
              <Typography variant="caption" className="!text-red-400 mt-1">
                {email.field.errors[0].message}
              </Typography>
            )}
          </Box>
        </Flex>

        <Box>
          <label className="text-sm text-zinc-400 mb-1 block">Subject</label>
          <input
            {...subject.inputProps}
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none"
            placeholder="How can we help?"
          />
          {subject.field.touched && subject.field.errors[0] && (
            <Typography variant="caption" className="!text-red-400 mt-1">
              {subject.field.errors[0].message}
            </Typography>
          )}
        </Box>

        <Box>
          <label className="text-sm text-zinc-400 mb-1 block">Message</label>
          <textarea
            name={message.inputProps.name}
            value={message.inputProps.value as string}
            onChange={message.inputProps.onChange}
            onBlur={message.inputProps.onBlur}
            rows={4}
            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none resize-none"
            placeholder="Tell us more..."
          />
          {message.field.touched && message.field.errors[0] && (
            <Typography variant="caption" className="!text-red-400 mt-1">
              {message.field.errors[0].message}
            </Typography>
          )}
        </Box>

        <Button
          type="submit"
          variant="primary"
          disabled={form.submitting || !form.valid}
          className="w-full !bg-gradient-to-r !from-cyan-500 !to-blue-500"
        >
          {form.submitting ? 'Sending...' : 'Send Message'}
        </Button>
      </Flex>
    </form>
  );
};
