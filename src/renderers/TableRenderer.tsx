import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

export function TableRenderer({
  item,
  telemetry,
  history,
  stylePreset = 'dark',
  themeMode,
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode ?? stylePreset);

  // Normalizacija podataka
  const directArray = item.bind ? telemetry?.[item.bind] : undefined;
  const isTupleArray =
    Array.isArray(directArray) && directArray.every((entry) => Array.isArray(entry) && entry.length >= 2);

  let rowsToDisplay: Array<{ value: unknown; timestamp?: string }> = [];

  if (isTupleArray) {
    rowsToDisplay = (directArray as [number, string][])
      .map(([val, ts]) => ({ value: val, timestamp: ts }))
      .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime())
      .slice(0, 10);
  } else if (Array.isArray(history)) {
    rowsToDisplay = history
      .filter((entry): entry is Record<string, unknown> => typeof entry === 'object' && entry !== null)
      .map((entry) => ({
        value: item.bind ? entry[item.bind] : entry.value,
        timestamp: entry.timestamp ? String(entry.timestamp) : undefined,
      }))
      .filter((r) => r.value !== undefined)
      .sort((a, b) => (b.timestamp && a.timestamp ? new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime() : 0))
      .slice(0, 10);
  }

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
          marginBottom: 'var(--theme-space-md, 12px)',
          color: styles.textPrimary || '#fff',
        }}
      >
        {item.title ?? item.id}
      </strong>

      {rowsToDisplay.length === 0 ? (
        <div style={{ color: styles.textMuted || 'var(--theme-text-muted, #888)', fontSize: '13px' }}>
          No telemetry recorded
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
            <thead>
              <tr
                style={{
                  background: styles.inputBg || 'var(--theme-input-bg, rgba(0,0,0,0.2))',
                  borderBottom: styles.cardBorder || 'var(--theme-card-border, 1px solid #333)',
                }}
              >
                <th style={{ padding: '8px 12px', color: styles.textSecondary || '#aaa', fontWeight: 500 }}>
                  Timestamp
                </th>
                <th style={{ padding: '8px 12px', color: styles.textSecondary || '#aaa', fontWeight: 500 }}>
                  {item.bind ?? 'Value'} {item.unit ? `(${item.unit})` : ''}
                </th>
              </tr>
            </thead>
            <tbody>
              {rowsToDisplay.map((row, idx) => (
                <tr
                  key={idx}
                  style={{
                    borderBottom: idx < rowsToDisplay.length - 1 ? (styles.cardBorder || '1px solid #333') : 'none',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <td
                    style={{
                      padding: '8px 12px',
                      color: styles.textSecondary || '#aaa',
                      fontVariantNumeric: 'tabular-nums',
                      fontFeatureSettings: '"tnum"',
                    }}
                  >
                    {row.timestamp ? new Date(row.timestamp).toLocaleString() : '-'}
                  </td>
                  <td
                    style={{
                      padding: '8px 12px',
                      fontWeight: 600,
                      color: styles.textPrimary || '#fff',
                      fontVariantNumeric: 'tabular-nums',
                      fontFeatureSettings: '"tnum"',
                    }}
                  >
                    {row.value !== undefined && row.value !== null ? `${row.value}` : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}