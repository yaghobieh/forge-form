import { Badge, Flex, Typography, Box, Button, BearIcons } from '@forgedevstack/bear';
import { STYLES, NUMBERS } from '../ForgeFormDevTools.const';
import { formatBytes, formatTime } from '../ForgeFormDevTools.utils';

const { DeleteIcon } = BearIcons;

type CacheItemProps = {
  persistKey: string;
  values: Record<string, unknown>;
  size: number;
  lastUpdated: number;
  onDelete: () => void;
};

export const CacheItem = ({ persistKey, values, size, lastUpdated, onDelete }: CacheItemProps) => {
  const fieldCount = Object.keys(values).length;

  return (
    <Box
      style={{
        padding: 12,
        borderRadius: NUMBERS.BORDER_RADIUS_MD,
        background: '#18181b',
        border: '1px solid #27272a',
      }}
    >
      <Flex justify="between" align="center">
        <Flex align="center" gap={8}>
          <Box
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: STYLES.accent.primary,
            }}
          />
          <Typography variant="body2" style={{ color: STYLES.text.primary, fontWeight: 500 }}>
            {persistKey}
          </Typography>
        </Flex>
        <Flex align="center" gap={8}>
          <Badge color="info" size="sm">{formatBytes(size)}</Badge>
          <Button variant="ghost" size="sm" onClick={onDelete} style={{ padding: 4 }}>
            <DeleteIcon size={NUMBERS.ICON_SIZE_SM} />
          </Button>
        </Flex>
      </Flex>

      <Flex style={{ marginTop: 8, fontSize: 11, color: STYLES.text.muted }} gap={16}>
        <span>{fieldCount} fields</span>
        <span>Updated: {formatTime(lastUpdated)}</span>
      </Flex>

      <Box
        style={{
          marginTop: 8,
          fontSize: 11,
          fontFamily: 'monospace',
          color: STYLES.text.secondary,
          background: '#0a0a0a',
          padding: '6px 8px',
          borderRadius: 4,
          maxHeight: 80,
          overflow: 'auto',
        }}
      >
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
          {JSON.stringify(values, null, 2)}
        </pre>
      </Box>
    </Box>
  );
};

