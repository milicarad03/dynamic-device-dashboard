import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function SwitchRenderer({
  item,
  telemetry,
  onCommand,
  disabled,
  stylePreset = 'dark',
  themeMode,
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode ?? stylePreset);
  //const currentValue = item.bind !== undefined ? Boolean(telemetry?.[item.bind]) : false;
  const rawValue =
  item.bind !== undefined
    ? telemetry?.[item.bind]
    : undefined;

const currentValue =
  item.onValue !== undefined
    ? rawValue === item.onValue
    : Boolean(rawValue);
 /* const handleToggle = () => {
    if (!onCommand || !item.command || !item.commandField) return;
    onCommand(item.command, { [item.commandField]: !currentValue });
  };*/
  const handleToggle = () => {
  if (
    !onCommand ||
    !item.command ||
    !item.commandField
  ) {
    return;
  }

  const nextValue =
  currentValue
    ? item.offValue ?? false
    : item.onValue ?? true;
  onCommand(
    item.command,
    {
      [item.commandField]:
        nextValue,
    },
  );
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      <div>
        <strong
          style={{
            fontSize: '14px',
            fontWeight: 600,
            display: 'block',
            color: styles.textPrimary || '#fff',
          }}
        >
          {item.title ?? item.id}
        </strong>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: currentValue ? (styles.successColor || 'var(--theme-success, #22c55e)') : (styles.textMuted || 'var(--theme-text-muted, #888)'),
            }}
          />
          <span style={{ fontSize: '12px', color: styles.textSecondary || 'var(--theme-text-secondary, #aaa)', fontWeight: 500 }}>
            {currentValue ? 'ACTIVE' : 'INACTIVE'}
          </span>
        </div>
      </div>

      {/* Switch Prekidač */}
      <button
        type="button"
        disabled={disabled}
        onClick={handleToggle}
        style={{
          position: 'relative',
          width: '52px',
          height: '28px',
          borderRadius: '14px',
          border: styles.inputBorder || 'var(--theme-input-border, 1px solid rgba(255,255,255,0.1))',
          background: currentValue ? (styles.successColor || 'var(--theme-success, #22c55e)') : (styles.inputBg || 'var(--theme-input-bg, rgba(0,0,0,0.2))'),
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          transition: 'background 0.3s ease',
          padding: '2px',
        }}
      >
        <div
          style={{
            width: '22px',
            height: '22px',
            borderRadius: '50%',
            background: '#ffffff',
            transform: currentValue ? 'translateX(24px)' : 'translateX(0)',
            transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}
        />
      </button>
    </div>
  );
}