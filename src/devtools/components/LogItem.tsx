import { Badge, Flex, Typography, Box } from '@forgedevstack/bear';
import type { DevToolsLogEntry } from '../ForgeFormDevTools.types';
import { LOG_COLORS, STYLES } from '../ForgeFormDevTools.const';
import { formatTime } from '../ForgeFormDevTools.utils';

type LogItemProps = {
  log: DevToolsLogEntry;
};

export const LogItem = ({ log }: LogItemProps) => {
  const badgeColor = log.type === 'error' ? 'danger'
    : log.type === 'submit' ? 'success'
    : log.type === 'validate' ? 'warning'
    : 'default';

  return (
    <Box
      style={{
        padding: '8px 12px',
        borderRadius: 6,
        background: '#18181b',
        fontSize: 12,
        borderLeft: `3px solid ${LOG_COLORS[log.type] || '#71717a'}`,
      }}
    >
      <Flex justify="between" align="center">
        <Flex align="center" gap={8}>
          <Badge size="sm" color={badgeColor}>
            {log.type}
          </Badge>
          {log.fieldName && (
            <Typography variant="caption" style={{ color: STYLES.text.secondary }}>
              {log.fieldName}
            </Typography>
          )}
        </Flex>
        <Typography variant="caption" style={{ color: '#525252' }}>
          {formatTime(log.timestamp)}
        </Typography>
      </Flex>
      {log.message && (
        <Typography variant="caption" style={{ color: STYLES.text.muted, marginTop: 4, display: 'block' }}>
          {log.message}
        </Typography>
      )}
    </Box>
  );
};
