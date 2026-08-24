import { useState } from 'react';
import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function NumericInputRenderer({
  item,
  onCommand,
  disabled,
  stylePreset = 'dark',
  themeMode,
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode ?? stylePreset);
  const [value, setValue] = useState('');
  const handleSubmit = () => {
    if (!onCommand || !item.command || !item.commandField) {
      return;
    }

    if (value.trim() === '') {
      return;
    }

    const numericValue = Number(value);

    if (Number.isNaN(numericValue)) {
      return;
    }

    if (
      typeof item.min === 'number' &&
      numericValue < item.min
    ) {
      return;
    }

    if (
      typeof item.max === 'number' &&
      numericValue > item.max
    ) {
      return;
    }

    onCommand(item.command, {
      [item.commandField]: numericValue,
    });
};

  return (
    <div
      className="dashboard-card"
      style={{
        padding: '16px',
        borderRadius: styles.borderRadius || 'var(--theme-radius, 12px)',
        background: styles.cardBackground || 'var(--theme-card-bg, #1e1e24)',
        border: styles.cardBorder || 'var(--theme-card-border, 1px solid #333)',
        boxShadow: styles.cardShadow || 'none',
        backdropFilter: styles.backdropFilter || 'none',
        color: styles.textPrimary || '#fff',
        fontFamily: 'inherit',
        boxSizing: 'border-box',
      }}
    >
      <strong
        style={{
          fontSize: '14px',
          fontWeight: 600,
          display: 'block',
          marginBottom: 'var(--theme-space-sm, 10px)',
          color: styles.textPrimary || '#fff',
        }}
      >
        {item.title ?? item.id}
      </strong>

      <div style={{ display: 'flex', gap: 'var(--theme-space-sm, 8px)' }}>
        <input
          type="number"
          value={value}
          min={item.min}
          max={item.max}
          step={item.step}
          disabled={disabled}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value"
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
            background: styles.inputBg || 'var(--theme-input-bg, rgba(0,0,0,0.2))',
            border: styles.inputBorder || 'var(--theme-input-border, 1px solid rgba(255,255,255,0.1))',
            color: styles.inputColor || 'var(--theme-input-color, #fff)',
            outline: 'none',
            fontSize: '13px',
            fontFamily: 'inherit',
            fontVariantNumeric: 'tabular-nums',
            fontFeatureSettings: '"tnum"',
          }}
        />

        <button
          type="button"
          onClick={handleSubmit}
          disabled={disabled || value === ''}
          style={{
            padding: 'var(--theme-btn-padding, 8px 16px)',
            borderRadius: 'var(--theme-btn-radius, 8px)',
            border: styles.cardBorder || 'none',
            background: styles.primaryColor || 'var(--theme-primary, #3b82f6)',
            color: 'var(--theme-btn-color, #ffffff)',
            fontWeight: 600,
            cursor: disabled || value === '' ? 'not-allowed' : 'pointer',
            opacity: disabled || value === '' ? 0.5 : 1,
            fontSize: '13px',
            transition: 'all 0.2s ease',
            fontFamily: 'inherit',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}