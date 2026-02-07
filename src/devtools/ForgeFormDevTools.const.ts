import type { ForgeFormDevToolsConfig, LogLevel } from './ForgeFormDevTools.types';

declare const __FORGE_FORM_VERSION__: string;

export const VERSION = typeof __FORGE_FORM_VERSION__ !== 'undefined' ? __FORGE_FORM_VERSION__ : '1.0.0';

export const NUMBERS = {
  PANEL_WIDTH: 360,
  MAX_LOGS: 100,
  Z_INDEX: 9999,
  TOGGLE_WIDTH: 40,
  TOGGLE_HEIGHT: 80,
  ICON_SIZE_SM: 14,
  ICON_SIZE_MD: 16,
  ICON_SIZE_LG: 20,
  BORDER_RADIUS_SM: 6,
  BORDER_RADIUS_MD: 8,
  BORDER_RADIUS_LG: 14,
  HEADER_ICON_SIZE: 32,
  POLL_INTERVAL: 500,
} as const;

export const DEFAULT_CONFIG: Required<ForgeFormDevToolsConfig> = {
  enabled: true,
  position: 'right',
  defaultOpen: true,
  logLevel: 'all',
  maxLogs: NUMBERS.MAX_LOGS,
  persistCache: true,
  panelWidth: NUMBERS.PANEL_WIDTH,
  showConsoleLog: true,
};

export const STORAGE_KEYS = {
  FORM_CACHE: 'forge-form:cache',
  DEVTOOLS_STATE: 'forge-form:devtools',
} as const;

export const LOG_LEVELS: Record<LogLevel, number> = {
  all: 0,
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
};

export const LOG_COLORS: Record<string, string> = {
  register: '#3b82f6',
  unregister: '#6b7280',
  change: '#8b5cf6',
  blur: '#6366f1',
  validate: '#f59e0b',
  submit: '#10b981',
  reset: '#71717a',
  error: '#ef4444',
  api: '#06b6d4',
};

export const BADGE_COLORS: Record<string, 'info' | 'warning' | 'danger' | 'success' | 'default'> = {
  touched: 'info',
  dirty: 'warning',
  invalid: 'danger',
  valid: 'success',
  validating: 'info',
};

export const STYLES = {
  panel: {
    background: '#09090b',
    border: '#27272a',
    headerBg: '#0a0a0a',
  },
  text: {
    primary: '#fafafa',
    secondary: '#a1a1aa',
    muted: '#71717a',
    error: '#ef4444',
    success: '#10b981',
  },
  accent: {
    primary: '#10b981',
    secondary: '#059669',
  },
} as const;

export const PORCUPINE_ASCII = `
    /\\  /\\  /\\
   (  )(  )(  )
    \\/  \\/  \\/
   .---------. 
  /  °    °   \\
 |      <      |
  \\   \\___/   /
   '---------'
`;

export const logForgeFormInit = (show = true): void => {
  if (!show || typeof console === 'undefined') return;
  
  const gradientStyle = [
    'background: linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
    'color: white',
    'font-weight: bold',
    'font-size: 16px',
    'padding: 8px 16px',
    'border-radius: 8px',
    'text-shadow: 0 1px 2px rgba(0,0,0,0.3)',
  ].join(';');
  
  const subtitleStyle = [
    'color: #10b981',
    'font-size: 12px',
    'font-weight: 500',
    'padding: 4px 0',
  ].join(';');
  
  const linkStyle = [
    'color: #6ee7b7',
    'font-size: 11px',
    'text-decoration: underline',
  ].join(';');

  console.log(
    `%c 🦔 Forge Form v${VERSION} %c\n` +
    `%cForm management made simple.%c\n` +
    `%chttps://forgedevstack.com%c`,
    gradientStyle,
    '',
    subtitleStyle,
    '',
    linkStyle,
    ''
  );
};
