import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function MetricRenderer({
  item,
  telemetry,
  themeMode = 'dark',
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode);
  const value = item.bind ? telemetry?.[item.bind] : undefined;
  const hasValue = value !== undefined && value !== null;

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
      {/* Header: Naslov + LIVE Indikator */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px',
        }}
      >
        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            color: styles.textSecondary || '#aaa',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {item.title ?? item.id}
        </span>

        {hasValue && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              className="pulse-dot"
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: styles.primaryColor || '#3b82f6',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: '10px',
                fontWeight: 700,
                color: styles.textSecondary || '#aaa',
                letterSpacing: '0.5px',
              }}
            >
              LIVE
            </span>
          </div>
        )}
      </div>

      {/* Vrednost sa tabular-nums */}
      <div
        style={{
          fontSize: '28px',
          fontWeight: 700,
          color: styles.primaryColor || '#3b82f6',
          fontVariantNumeric: 'tabular-nums',
          fontFeatureSettings: '"tnum"',
          lineHeight: 1.2,
        }}
      >
        {!hasValue ? (
          <span style={{ fontSize: '16px', color: styles.textMuted || '#888', fontWeight: 500 }}>N/A</span>
        ) : (
          <>
            {String(value)}
            {item.unit && (
              <span
                style={{
                  fontSize: '14px',
                  marginLeft: '6px',
                  color: styles.textSecondary || '#aaa',
                  fontWeight: 500,
                }}
              >
                {item.unit}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
}