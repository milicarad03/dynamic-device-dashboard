import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function SwitchRenderer({
  item,
  telemetry,
  onCommand,
  disabled,
  themeMode = 'dark',
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode);
  const currentValue = item.bind !== undefined ? Boolean(telemetry[item.bind]) : false;

  const handleToggle = () => {
    if (!onCommand || !item.command || !item.commandField) return;
    onCommand(item.command, { [item.commandField]: !currentValue });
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <strong style={{ fontSize: '14px', fontWeight: 600, display: 'block' }}>{item.title ?? item.id}</strong>
        <span style={{ fontSize: '12px', color: styles.textSecondary }}>
          Status: {currentValue ? 'ACTIVE' : 'INACTIVE'}
        </span>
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
          border: 'none',
          background: currentValue ? styles.successColor : styles.inputBg,
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'background 0.3s ease',
          padding: '2px',
        }}
      >
        <div
          style={{
            width: '24px',
            height: '24px',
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