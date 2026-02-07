import { Badge, Flex, Typography, Box } from '@forgedevstack/bear';
import type { FieldState } from '../../types';
import { STYLES, NUMBERS } from '../ForgeFormDevTools.const';

type FieldItemProps = {
  name: string;
  field: FieldState;
  isSelected: boolean;
  onSelect: () => void;
};

export const FieldItem = ({ name, field, isSelected, onSelect }: FieldItemProps) => {
  return (
    <Box
      onClick={onSelect}
      style={{
        padding: 12,
        borderRadius: NUMBERS.BORDER_RADIUS_MD,
        background: isSelected ? 'rgba(16, 185, 129, 0.1)' : '#18181b',
        border: isSelected ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid #27272a',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
      }}
    >
      <Flex justify="between" align="center">
        <Flex align="center" gap={8}>
          <Box
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: field.valid ? STYLES.text.success : STYLES.text.error,
            }}
          />
          <Typography variant="body2" style={{ color: STYLES.text.primary, fontWeight: 500 }}>
            {name}
          </Typography>
        </Flex>
        <Flex align="center" gap={4}>
          {field.validating && <Badge color="info" size="sm">validating</Badge>}
          {field.touched && <Badge color="info" size="sm">touched</Badge>}
          {field.dirty && <Badge color="warning" size="sm">dirty</Badge>}
          {!field.valid && <Badge color="danger" size="sm">invalid</Badge>}
          {field.valid && field.touched && <Badge color="success" size="sm">valid</Badge>}
        </Flex>
      </Flex>

      <Box
        style={{
          marginTop: 8,
          fontSize: 12,
          fontFamily: 'monospace',
          color: STYLES.text.secondary,
          background: '#0a0a0a',
          padding: '6px 8px',
          borderRadius: 4,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {field.value === '' ? (
          <span style={{ color: '#525252', fontStyle: 'italic' }}>empty</span>
        ) : (
          JSON.stringify(field.value)
        )}
      </Box>

      {isSelected && (
        <Box style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #27272a' }}>
          <Typography variant="caption" style={{ color: STYLES.text.muted, marginBottom: 8, display: 'block' }}>
            Details
          </Typography>
          <Box style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
            <span style={{ color: STYLES.text.muted }}>Initial:</span>
            <span style={{ color: STYLES.text.secondary, fontFamily: 'monospace' }}>
              {JSON.stringify(field.initialValue) || '""'}
            </span>
            <span style={{ color: STYLES.text.muted }}>Validators:</span>
            <span style={{ color: STYLES.text.secondary }}>{field.validators.length}</span>
          </Box>
          {field.errors.length > 0 && (
            <Box style={{ marginTop: 12 }}>
              <Typography variant="caption" style={{ color: STYLES.text.error, marginBottom: 4, display: 'block' }}>
                Errors
              </Typography>
              {field.errors.map((err, i) => (
                <Box key={i} style={{ fontSize: 12, color: '#fca5a5', padding: '4px 0' }}>
                  {err.message}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
