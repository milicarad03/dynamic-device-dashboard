import { useState, useMemo } from 'react';
import type { DashboardRendererProps } from '../types/dashboard.types';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

interface ParsedPoint {
  value: number;
  timestamp?: string;
  rawDate?: Date;
}

type TimeRangeOption = 'ALL' | '1H' | '6H' | '24H';

export function LineChartRenderer({
  item,
  history,
  themeMode = 'dark',
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode);
  const [selectedRange, setSelectedRange] = useState<TimeRangeOption>('ALL');

  if (!Array.isArray(history)) {
    return <div style={{ color: styles.textMuted, padding: '12px' }}>No history data</div>;
  }

  // 1. Unificirano parsiranje i čišćenje ulaznih podataka
  const parsedPoints = useMemo(() => {
    return history
      .map((entry): ParsedPoint | null => {
        // Slučaj A: Tuple [value, timestamp]
        if (Array.isArray(entry) && entry.length >= 2) {
          const val = Number(entry[0]);
          const dateStr = String(entry[1]);
          return {
            value: isNaN(val) ? (null as any) : val,
            timestamp: dateStr,
            rawDate: new Date(dateStr),
          };
        }

        // Slučaj B: Objekat { timestamp: '...', [bind]: val }
        if (typeof entry === 'object' && entry !== null) {
          const record = entry as Record<string, unknown>;
          const bindKey = item.bind ?? '';

          const rawVal = record[bindKey] !== undefined ? record[bindKey] : record.value;
          const val = Number(rawVal);
          const ts = record.timestamp ? String(record.timestamp) : undefined;

          if (rawVal !== undefined && !isNaN(val)) {
            return {
              value: val,
              timestamp: ts,
              rawDate: ts ? new Date(ts) : undefined,
            };
          }
          return null;
        }

        // Slučaj C: Prosti brojevi
        if (typeof entry === 'number' && !isNaN(entry)) {
          return { value: entry };
        }

        return null;
      })
      .filter((pt): pt is ParsedPoint => pt !== null && pt.value !== null && pt.value !== undefined)
      .sort((a, b) => {
        if (!a.rawDate || !b.rawDate) return 0;
        return a.rawDate.getTime() - b.rawDate.getTime();
      });
  }, [history, item.bind]);

  // 2. Filtriranje prema vremenskim rangovima (Time Presets)
  const filteredPoints = useMemo(() => {
    if (selectedRange === 'ALL' || parsedPoints.length === 0) return parsedPoints;

    const latestPoint = parsedPoints[parsedPoints.length - 1];
    if (!latestPoint.rawDate) return parsedPoints;

    const latestTime = latestPoint.rawDate.getTime();
    const hoursMap: Record<Exclude<TimeRangeOption, 'ALL'>, number> = {
      '1H': 1,
      '6H': 6,
      '24H': 24,
    };

    const cutoff = latestTime - hoursMap[selectedRange] * 60 * 60 * 1000;
    return parsedPoints.filter((pt) => pt.rawDate && pt.rawDate.getTime() >= cutoff);
  }, [parsedPoints, selectedRange]);

  // 3. Priprema za Recharts
  const chartData = useMemo(() => {
    return filteredPoints.map((pt, idx) => ({
      timestamp: pt.rawDate
        ? pt.rawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        : `#${idx + 1}`,
      fullTimestamp: pt.rawDate ? pt.rawDate.toLocaleString() : 'N/A',
      value: pt.value,
    }));
  }, [filteredPoints]);

  // Statistika (Prosečna vrednost za referentnu liniju)
  const avgValue = useMemo(() => {
    if (chartData.length === 0) return 0;
    const sum = chartData.reduce((acc, curr) => acc + curr.value, 0);
    return Number((sum / chartData.length).toFixed(2));
  }, [chartData]);

  if (chartData.length === 0) {
    return <div style={{ color: styles.textMuted, padding: '12px' }}>No chart data available</div>;
  }

  const gradientId = `colorValue-${item.id}`;

  return (
    <div
      style={{
        width: '100%',
        padding: '16px',
        borderRadius: styles.borderRadius,
        background: styles.cardBackground,
        border: styles.cardBorder,
        boxShadow: styles.cardShadow,
        backdropFilter: styles.backdropFilter,
        color: styles.textPrimary,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Header sa Naslovom i Preset Dugmadima za Zumiranje/Opseg */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <div>
          <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: styles.textPrimary }}>
            {item.title ?? item.id}
          </h4>
          <span style={{ fontSize: '12px', color: styles.textSecondary }}>
            Average: {avgValue} {item.unit ?? ''}
          </span>
        </div>

        {/* Range Selectors */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            background: styles.inputBg,
            padding: '3px',
            borderRadius: '8px',
            border: styles.inputBorder,
          }}
        >
          {(['1H', '6H', '24H', 'ALL'] as TimeRangeOption[]).map((range) => {
            const isSelected = selectedRange === range;
            return (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                style={{
                  border: 'none',
                  background: isSelected ? styles.primaryColor : 'transparent',
                  color: isSelected ? '#ffffff' : styles.textSecondary,
                  fontWeight: isSelected ? 600 : 500,
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>

      {/* Area Chart Container */}
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={styles.primaryColor} stopOpacity={0.4} />
                <stop offset="95%" stopColor={styles.primaryColor} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={styles.isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6'}
            />

            <XAxis
              dataKey="timestamp"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: styles.textMuted }}
              dy={8}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: styles.textMuted }}
              domain={['auto', 'auto']}
              tickFormatter={(val) => `${val}`}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div
                      style={{
                        background: styles.isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(8px)',
                        color: styles.textPrimary,
                        padding: '10px 14px',
                        borderRadius: '8px',
                        boxShadow: styles.cardShadow,
                        border: styles.cardBorder,
                        fontSize: '12px',
                      }}
                    >
                      <div style={{ color: styles.textSecondary, marginBottom: '4px', fontSize: '11px' }}>
                        {data.fullTimestamp}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: '14px', color: styles.primaryColor }}>
                        {data.value} {item.unit ?? ''}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            {/* Referentna linija za prosečnu vrednost */}
            <ReferenceLine y={avgValue} stroke={styles.textMuted} strokeDasharray="3 3" opacity={0.5} />

            <Area
              type="monotone"
              dataKey="value"
              stroke={styles.primaryColor}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={`url(#${gradientId})`}
              activeDot={{ r: 6, fill: styles.primaryColor, stroke: '#ffffff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}