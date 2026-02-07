import { useEffect } from 'react';
import '@forgedevstack/bear/styles.css';
import {
  BearProvider,
  Button,
  Badge,
  Typography,
  Flex,
  Divider,
  Box,
  BearIcons,
} from '@forgedevstack/bear';
import type { ForgeFormDevToolsConfig, LogLevel } from './ForgeFormDevTools.types';
import { VERSION, STYLES, NUMBERS, logForgeFormInit } from './ForgeFormDevTools.const';
import { useForgeFormDevTools } from './useForgeFormDevTools';
import { FieldItem, LogItem, CacheItem } from './components';
import { formatBytes } from './ForgeFormDevTools.utils';

const { CheckIcon, XIcon, CloseIcon, DeleteIcon, FilterIcon, ChevronLeftIcon, ChevronRightIcon } = BearIcons;

/**
 * Forge Form DevTools Panel
 *
 * A developer tool for inspecting and debugging form state in real-time.
 * Shows all registered forms, their fields, validation status, and logs.
 *
 * @example
 * ```tsx
 * import { ForgeFormDevTools } from '@forgedevstack/forge-form/devtools';
 *
 * function App() {
 *   return (
 *     <>
 *       <FormProvider>
 *         <MyForm />
 *       </FormProvider>
 *       <ForgeFormDevTools />
 *     </>
 *   );
 * }
 * ```
 *
 * @param props - Configuration options
 * @param props.enabled - Enable/disable DevTools (default: true)
 * @param props.position - Panel position: 'right' | 'left' | 'bottom' (default: 'right')
 * @param props.defaultOpen - Open by default (default: true)
 * @param props.logLevel - Filter logs: 'all' | 'error' | 'warn' | 'info' | 'debug'
 * @param props.maxLogs - Maximum logs to keep (default: 100)
 * @param props.persistCache - Persist form values on refresh (default: true)
 * @param props.panelWidth - Panel width in pixels (default: 360)
 */
export const ForgeFormDevTools = (props: ForgeFormDevToolsConfig): JSX.Element | null => {
  const { state, config, selectedForm, filteredLogs, formInfos, cachedForms, cacheTotalSize, actions } = useForgeFormDevTools(props);

  useEffect(() => {
    logForgeFormInit(config.showConsoleLog);
  }, [config.showConsoleLog]);

  if (!config.enabled) return null;

  if (!state.isOpen) {
    const isRight = config.position === 'right';
    return (
      <BearProvider defaultMode="dark">
        <Button
          variant="primary"
          onClick={() => actions.setIsOpen(true)}
          aria-label="Open Forge Form DevTools"
          style={{
            position: 'fixed',
            right: isRight ? 0 : 'auto',
            left: !isRight ? 0 : 'auto',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: NUMBERS.Z_INDEX,
            width: NUMBERS.TOGGLE_WIDTH,
            height: NUMBERS.TOGGLE_HEIGHT,
            background: `linear-gradient(135deg, ${STYLES.accent.primary}, ${STYLES.accent.secondary})`,
            border: 'none',
            borderRadius: isRight
              ? `${NUMBERS.BORDER_RADIUS_MD}px 0 0 ${NUMBERS.BORDER_RADIUS_MD}px`
              : `0 ${NUMBERS.BORDER_RADIUS_MD}px ${NUMBERS.BORDER_RADIUS_MD}px 0`,
            padding: 0,
            minWidth: 'auto',
            boxShadow: `${isRight ? '-' : ''}4px 0 20px rgba(16, 185, 129, 0.3)`,
          }}
        >
          {isRight ? (
            <ChevronLeftIcon size={NUMBERS.ICON_SIZE_LG} color="white" />
          ) : (
            <ChevronRightIcon size={NUMBERS.ICON_SIZE_LG} color="white" />
          )}
        </Button>
      </BearProvider>
    );
  }

  return (
    <BearProvider defaultMode="dark">
      <Box
        style={{
          position: 'fixed',
          right: config.position === 'right' ? 0 : 'auto',
          left: config.position === 'left' ? 0 : 'auto',
          top: 0,
          bottom: 0,
          width: config.panelWidth,
          zIndex: NUMBERS.Z_INDEX,
          background: STYLES.panel.background,
          borderLeft: config.position === 'right' ? `1px solid ${STYLES.panel.border}` : 'none',
          borderRight: config.position === 'left' ? `1px solid ${STYLES.panel.border}` : 'none',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          boxShadow: config.position === 'right' ? '-4px 0 30px rgba(0, 0, 0, 0.5)' : '4px 0 30px rgba(0, 0, 0, 0.5)',
        }}
      >
        <Box style={{ padding: 16, borderBottom: `1px solid ${STYLES.panel.border}`, background: STYLES.panel.headerBg }}>
          <Flex justify="between" align="center">
            <Flex align="center" gap={12}>
              <Box
                style={{
                  width: NUMBERS.HEADER_ICON_SIZE,
                  height: NUMBERS.HEADER_ICON_SIZE,
                  borderRadius: NUMBERS.BORDER_RADIUS_MD,
                  background: `linear-gradient(135deg, ${STYLES.accent.primary}, ${STYLES.accent.secondary})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg viewBox="0 0 24 24" fill="white" style={{ width: NUMBERS.ICON_SIZE_MD, height: NUMBERS.ICON_SIZE_MD }}>
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                </svg>
              </Box>
              <Box>
                <Typography variant="h6" style={{ color: STYLES.text.primary, margin: 0 }}>
                  Form DevTools
                </Typography>
                <Typography variant="caption" style={{ color: STYLES.text.muted }}>
                  by Forge
                </Typography>
              </Box>
            </Flex>
            <Flex align="center" gap={8}>
              <Badge color="success" size="sm">v{VERSION}</Badge>
              <Button variant="ghost" size="sm" onClick={() => actions.setIsOpen(false)}>
                <CloseIcon size={NUMBERS.ICON_SIZE_MD} />
              </Button>
            </Flex>
          </Flex>
        </Box>

        {formInfos.length > 1 && (
          <Box style={{ padding: '8px 16px', borderBottom: `1px solid ${STYLES.panel.border}` }}>
            <select
              value={state.selectedFormId ?? ''}
              onChange={(e) => actions.setSelectedFormId(e.target.value || null)}
              aria-label="Select form"
              style={{
                width: '100%',
                background: '#18181b',
                color: STYLES.text.primary,
                fontSize: 13,
                borderRadius: NUMBERS.BORDER_RADIUS_SM,
                padding: '8px 12px',
                border: `1px solid ${STYLES.panel.border}`,
                outline: 'none',
              }}
            >
              {formInfos.map((form) => (
                <option key={form.id} value={form.id}>{form.name}</option>
              ))}
            </select>
          </Box>
        )}

        <Flex style={{ borderBottom: `1px solid ${STYLES.panel.border}` }}>
          {(['fields', 'logs', 'cache'] as const).map((tab) => (
            <Button
              key={tab}
              variant={state.activeTab === tab ? 'ghost' : 'ghost'}
              onClick={() => actions.setActiveTab(tab)}
              style={{
                flex: 1,
                borderRadius: 0,
                borderBottom: state.activeTab === tab ? `2px solid ${STYLES.accent.primary}` : '2px solid transparent',
                color: state.activeTab === tab ? STYLES.accent.primary : STYLES.text.muted,
              }}
            >
              {tab === 'fields'
                ? `Fields ${selectedForm ? `(${Object.keys(selectedForm.fields).length})` : ''}`
                : tab === 'logs'
                ? `Logs (${filteredLogs.length})`
                : `Cache (${cachedForms.length})`}
            </Button>
          ))}
        </Flex>

        {state.activeTab === 'logs' && (
          <Box style={{ padding: '8px 16px', borderBottom: `1px solid ${STYLES.panel.border}`, background: '#0a0a0a' }}>
            <Flex justify="between" align="center">
              <Flex align="center" gap={8}>
                <FilterIcon size={NUMBERS.ICON_SIZE_SM} style={{ color: STYLES.text.muted }} />
                <select
                  value={state.logLevel}
                  onChange={(e) => actions.setLogLevel(e.target.value as LogLevel)}
                  aria-label="Filter log level"
                  style={{
                    background: 'transparent',
                    color: STYLES.text.secondary,
                    fontSize: 12,
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <option value="all">All Logs</option>
                  <option value="error">Errors Only</option>
                  <option value="warn">Warnings+</option>
                  <option value="info">Info+</option>
                </select>
              </Flex>
              <Button variant="ghost" size="sm" onClick={actions.clearLogs}>
                <DeleteIcon size={NUMBERS.ICON_SIZE_SM} />
              </Button>
            </Flex>
          </Box>
        )}

        {state.activeTab === 'cache' && (
          <Box style={{ padding: '8px 16px', borderBottom: `1px solid ${STYLES.panel.border}`, background: '#0a0a0a' }}>
            <Flex justify="between" align="center">
              <Flex align="center" gap={8}>
                <Typography variant="caption" style={{ color: STYLES.text.muted }}>
                  Total: {formatBytes(cacheTotalSize)}
                </Typography>
              </Flex>
              <Button
                variant="ghost"
                size="sm"
                onClick={actions.clearAllCache}
                disabled={cachedForms.length === 0}
              >
                <DeleteIcon size={NUMBERS.ICON_SIZE_SM} />
                <span style={{ marginLeft: 4, fontSize: 11 }}>Clear All</span>
              </Button>
            </Flex>
          </Box>
        )}

        <Box style={{ flex: 1, overflow: 'auto', padding: 12 }}>
          {!selectedForm ? (
            <Box style={{ textAlign: 'center', padding: 40, color: STYLES.text.muted }}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                style={{ width: 48, height: 48, margin: '0 auto 16px', opacity: 0.5 }}
              >
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                <rect x="9" y="3" width="6" height="4" rx="1" />
              </svg>
              <Typography variant="body2" style={{ color: STYLES.text.muted, marginBottom: 8 }}>
                No forms detected
              </Typography>
              <Typography variant="caption" style={{ color: STYLES.text.muted }}>
                Wrap your form with FormProvider
              </Typography>
            </Box>
          ) : state.activeTab === 'fields' ? (
            <Flex direction="column" gap={8}>
              {Object.entries(selectedForm.fields).map(([name, field]) => (
                <FieldItem
                  key={name}
                  name={name}
                  field={field}
                  isSelected={state.selectedFieldName === name}
                  onSelect={() => actions.setSelectedFieldName(state.selectedFieldName === name ? null : name)}
                />
              ))}
            </Flex>
          ) : state.activeTab === 'cache' ? (
            cachedForms.length === 0 ? (
              <Box style={{ textAlign: 'center', padding: 40, color: STYLES.text.muted }}>
                <Typography variant="body2">No cached forms</Typography>
                <Typography variant="caption">Enable persistValues on FormProvider</Typography>
              </Box>
            ) : (
              <Flex direction="column" gap={8}>
                {cachedForms.map((cache) => (
                  <CacheItem
                    key={cache.persistKey}
                    persistKey={cache.persistKey}
                    values={cache.values}
                    size={cache.size}
                    lastUpdated={cache.lastUpdated}
                    onDelete={() => actions.deleteCacheEntry(cache.persistKey)}
                  />
                ))}
              </Flex>
            )
          ) : filteredLogs.length === 0 ? (
            <Box style={{ textAlign: 'center', padding: 40, color: STYLES.text.muted }}>
              <Typography variant="body2">No activity yet</Typography>
              <Typography variant="caption">Interact with the form</Typography>
            </Box>
          ) : (
            <Flex direction="column" gap={4}>
              {filteredLogs.map((log) => (
                <LogItem key={log.id} log={log} />
              ))}
            </Flex>
          )}
        </Box>

        {selectedForm && (
          <>
            <Divider />
            <Box style={{ padding: 16, background: STYLES.panel.headerBg }}>
              <Flex justify="between" align="center" style={{ fontSize: 12 }}>
                <Flex align="center" gap={8}>
                  {selectedForm.valid ? (
                    <CheckIcon size={NUMBERS.ICON_SIZE_SM} style={{ color: STYLES.text.success }} />
                  ) : (
                    <XIcon size={NUMBERS.ICON_SIZE_SM} style={{ color: STYLES.text.error }} />
                  )}
                  <Typography
                    variant="caption"
                    style={{ color: selectedForm.valid ? STYLES.text.success : STYLES.text.error }}
                  >
                    {selectedForm.valid ? 'Form Valid' : 'Form Invalid'}
                  </Typography>
                </Flex>
                <Flex align="center" gap={16}>
                  <Typography variant="caption" style={{ color: STYLES.text.muted }}>
                    {Object.keys(selectedForm.fields).length} fields
                  </Typography>
                  <Typography variant="caption" style={{ color: STYLES.text.muted }}>
                    {selectedForm.submitCount} submits
                  </Typography>
                </Flex>
              </Flex>
            </Box>
          </>
        )}
      </Box>
    </BearProvider>
  );
};

export default ForgeFormDevTools;
