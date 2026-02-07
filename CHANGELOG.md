# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-02-02

### Added

- Initial release
- `FormProvider` component for React
- `useForm` hook for form state and actions
- `useField` hook for individual field management
- `FormStore` core class for framework-agnostic usage
- Built-in validators:
  - `required` - Required field validation
  - `email` - Email format validation
  - `url` - URL format validation
  - `phone` - Phone number validation
  - `min` / `max` - Number range validation
  - `minLength` / `maxLength` - String length validation
  - `pattern` - Regex pattern validation
  - `number` / `integer` / `positive` - Number type validation
  - `match` - Field matching validation
  - `oneOf` - Allowed values validation
  - `custom` - Custom validation function
  - `compose` - Combine multiple validators
  - `when` - Conditional validation
- DevTools panel with:
  - Fields inspector (state, errors, touched, dirty)
  - Activity logs (register, change, validate, submit)
  - Form statistics
- Full TypeScript support
- Zero external dependencies for validation
- Bear UI integration for DevTools theming

### Technical

- React 16.8+ support
- useSyncExternalStore for state synchronization
- Tree-shakeable exports
- ESM and CJS builds

