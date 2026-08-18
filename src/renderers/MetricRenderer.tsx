import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function MetricRenderer({
  item,
  telemetry,
  themeMode = 'dark',
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode);
  const value = item.bind ? telemetry[item.bind] : undefined;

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
      <span style={{ fontSize: '12px', fontWeight: 500, color: styles.textSecondary, textTransform: 'uppercase' }}>
        {item.title ?? item.id}
      </span>

      <div style={{ marginTop: '8px', fontSize: '24px', fontWeight: 700, color: styles.primaryColor }}>
        {value === undefined || value === null ? (
          <span style={{ fontSize: '16px', color: styles.textMuted }}>N/A</span>
        ) : (
          <>
            {String(value)}
            {item.unit && <span style={{ fontSize: '14px', marginLeft: '4px', color: styles.textSecondary }}>{item.unit}</span>}
          </>
        )}
      </div>
    </div>
  );
}