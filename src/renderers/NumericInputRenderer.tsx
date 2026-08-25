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

  // Računamo da li je uneta vrednost van dozvoljenog opsega
  const numericValue = Number(value);
  const hasValue = value.trim() !== '' && !Number.isNaN(numericValue);
  
  const isBelowMin = typeof item.min === 'number' && hasValue && numericValue < item.min;
  const isAboveMax = typeof item.max === 'number' && hasValue && numericValue > item.max;
  const isOutOfRange = isBelowMin || isAboveMax;

  const handleSubmit = () => {
    if (!onCommand || !item.command || !item.commandField || !hasValue || isOutOfRange) {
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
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
              // Dinamička boja ivice: crvena ako je izvan opsega, inače standardna
              border: isOutOfRange 
                ? '1px solid #ef4444' 
                : (styles.inputBorder || 'var(--theme-input-border, 1px solid rgba(255,255,255,0.1))'),
              color: styles.inputColor || 'var(--theme-input-color, #fff)',
              outline: 'none',
              fontSize: '13px',
              fontFamily: 'inherit',
              fontVariantNumeric: 'tabular-nums',
            }}
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={disabled || !hasValue || isOutOfRange}
            style={{
              padding: 'var(--theme-btn-padding, 8px 16px)',
              borderRadius: 'var(--theme-btn-radius, 8px)',
              border: styles.cardBorder || 'none',
              background: styles.primaryColor || 'var(--theme-primary, #3b82f6)',
              color: 'var(--theme-btn-color, #ffffff)',
              fontWeight: 600,
              cursor: disabled || !hasValue || isOutOfRange ? 'not-allowed' : 'pointer',
              opacity: disabled || !hasValue || isOutOfRange ? 0.5 : 1,
              fontSize: '13px',
              transition: 'all 0.2s ease',
              fontFamily: 'inherit',
            }}
          >
            Send
          </button>
        </div>

        {/* Prikaz opsega ili greške ispod inputa */}
        <div style={{ fontSize: '11px', display: 'flex', justifyContent: 'space-between', color: isOutOfRange ? '#ef4444' : 'rgba(255,255,255,0.5)' }}>
          <span>
            {item.min !== undefined && item.max !== undefined 
              ? `Allowed range: ${item.min} - ${item.max}` 
              : item.min !== undefined ? `Min: ${item.min}` : item.max !== undefined ? `Max: ${item.max}` : ''}
          </span>
          {isOutOfRange && <span>Value is out of range!</span>}
        </div>
      </div>
    </div>
  );
}