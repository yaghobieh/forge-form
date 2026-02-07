import '@forgedevstack/bear/styles.css';
import { BearProvider, Typography, Badge, Divider, Card, Flex, Box } from '@forgedevstack/bear';
import { ForgeForm } from '@forgedevstack/forge-form';
import { ForgeFormDevTools } from '@forgedevstack/forge-form/devtools';
import { RegistrationForm } from './components/RegistrationForm';
import { ContactForm } from './components/ContactForm';
import { LoginForm } from './components/LoginForm';
import { ForgeFormLogo } from './components/ForgeFormLogo';

function App() {
  const handleRegistration = (values: Record<string, unknown>) => {
    alert(`Registration submitted!\n\n${JSON.stringify(values, null, 2)}`);
  };

  const handleContact = (values: Record<string, unknown>) => {
    alert(`Contact form submitted!\n\n${JSON.stringify(values, null, 2)}`);
  };

  const handleLogin = (values: Record<string, unknown>) => {
    alert(`Login submitted!\n\n${JSON.stringify(values, null, 2)}`);
  };

  return (
    <BearProvider defaultMode="dark">
      <div className="min-h-screen py-12 px-4" style={{ paddingRight: 400 }}>
        <div className="max-w-2xl mx-auto">
          <header className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <ForgeFormLogo size={56} variant="full" theme="dark" />
            </div>
            <Typography variant="body1" color="secondary" className="mb-4">
              Lightweight form management with built-in validation
            </Typography>
            <div className="flex justify-center gap-2">
              <Badge color="success" size="md">v1.0.0</Badge>
              <Badge color="info" size="md">React</Badge>
              <Badge color="warning" size="md">DevTools</Badge>
            </div>
          </header>

          <Flex direction="column" gap={16}>
            {/* Registration Form */}
            <Card className="!bg-zinc-900/50 !border-zinc-800">
              <Box className="p-6">
                <Flex justify="between" align="center" className="mb-4">
                  <Typography variant="h5" className="!text-white !font-semibold">
                    Registration Form
                  </Typography>
                  <Badge color="primary" size="sm">Full Validation</Badge>
                </Flex>
                <Divider className="!mb-6" />
                
                <ForgeForm
                  name="Registration"
                  initialValues={{
                    firstName: '',
                    lastName: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    phone: '',
                    website: '',
                    age: '',
                    role: '',
                    terms: false,
                  }}
                  onSubmit={handleRegistration}
                  validateOnBlur
                  validateOnChange
                  persistValues
                  persistKey="registration-form"
                >
                  <RegistrationForm />
                </ForgeForm>
              </Box>
            </Card>

            {/* Contact Form */}
            <Card className="!bg-zinc-900/50 !border-zinc-800">
              <Box className="p-6">
                <Flex justify="between" align="center" className="mb-4">
                  <Typography variant="h5" className="!text-white !font-semibold">
                    Contact Form
                  </Typography>
                  <Badge color="info" size="sm">API Submit</Badge>
                </Flex>
                <Divider className="!mb-6" />
                
                <ForgeForm
                  name="Contact"
                  initialValues={{
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                  }}
                  onSubmit={handleContact}
                  validateOnBlur
                  submitApi={{
                    url: 'https://httpbin.org/post',
                    method: 'POST',
                    onSuccess: (res) => console.log('API Success:', res),
                    onApiError: (err) => console.error('API Error:', err),
                  }}
                >
                  <ContactForm />
                </ForgeForm>
              </Box>
            </Card>

            {/* Login Form */}
            <Card className="!bg-zinc-900/50 !border-zinc-800">
              <Box className="p-6">
                <Flex justify="between" align="center" className="mb-4">
                  <Typography variant="h5" className="!text-white !font-semibold">
                    Login Form
                  </Typography>
                  <Badge color="success" size="sm">Simple</Badge>
                </Flex>
                <Divider className="!mb-6" />
                
                <ForgeForm
                  name="Login"
                  initialValues={{
                    email: '',
                    password: '',
                    remember: false,
                  }}
                  onSubmit={handleLogin}
                  validateOnSubmit
                >
                  <LoginForm />
                </ForgeForm>
              </Box>
            </Card>
          </Flex>

          <footer className="mt-12 text-center">
            <Typography variant="body2" color="secondary">
              Part of the{' '}
              <a href="https://forgedevstack.com" className="text-emerald-400 hover:underline">
                ForgeStack
              </a>{' '}
              ecosystem
            </Typography>
          </footer>
        </div>
      </div>

      <ForgeFormDevTools showConsoleLog />
    </BearProvider>
  );
}

export default App;
