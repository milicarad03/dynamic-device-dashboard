import { useState } from 'react';
import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function NumericInputRenderer({
  item,
  onCommand,
  disabled,
  themeMode = 'dark',
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode);
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (!onCommand || !item.command || !item.commandField) return;
    const numericValue = Number(value);
    if (Number.isNaN(numericValue)) return;
    onCommand(item.command, { [item.commandField]: numericValue });
  };

  return (
    <div
      style={{
        padding: '16px',
        borderRadius: styles.borderRadius,
        background: styles.cardBackground,
        border: styles.cardBorder,
        boxShadow: styles.cardShadow,
        backdropFilter: styles.backdropFilter,
        color: styles.textPrimary,
      }}
    >
      <strong style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '10px' }}>
        {item.title ?? item.id}
      </strong>

      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          type="number"
          value={value}
          min={item.min}
          max={item.max}
          step={item.step}
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value..."
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: '8px',
            background: styles.inputBg,
            border: styles.inputBorder,
            color: styles.inputColor,
            outline: 'none',
            fontSize: '13px',
          }}
        />

        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || value === ''}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: 'none',
            background: styles.primaryColor,
            color: '#ffffff',
            fontWeight: 600,
            cursor: disabled || value === '' ? 'not-allowed' : 'pointer',
            opacity: disabled || value === '' ? 0.5 : 1,
            fontSize: '13px',
            transition: 'background 0.2s ease',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}