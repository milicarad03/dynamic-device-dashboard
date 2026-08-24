import React, { useState, useMemo, useCallback } from 'react';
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
  ReferenceArea,
} from 'recharts';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

interface ParsedPoint {
  value: number;
  timestamp?: string;
  rawDate?: Date;
}

type TimeRangeOption = 'ALL' | '1H' | '6H' | '24H';

export const LineChartRenderer: React.FC<DashboardRendererProps & { themeMode?: ThemeMode }> = React.memo(({
  item,
  telemetry,
  history,
  stylePreset = 'dark',
  themeMode,
}) => {
  const styles = getThemeStyles(themeMode ?? stylePreset);
  const [selectedRange, setSelectedRange] = useState<TimeRangeOption>('ALL');

  // Stanja za indeksni zoom
  const [zoomIndex, setZoomIndex] = useState<{ left: number; right: number } | null>(null);
  const [refAreaLeft, setRefAreaLeft] = useState<number | null>(null);
  const [refAreaRight, setRefAreaRight] = useState<number | null>(null);

  const bindKey = item.bind;
  const currentValue = bindKey && telemetry && typeof telemetry === 'object' ? Number(telemetry[bindKey]) : undefined;

  // 1. Parsiranje i filtriranje podataka po bindKey-u
  const parsedPoints = useMemo(() => {
    let rawHistory: any[] = [];
    if (Array.isArray(history)) {
      rawHistory = history;
    } else if (history && typeof history === 'object' && bindKey && Array.isArray((history as Record<string, unknown>)[bindKey])) {
      rawHistory = (history as Record<string, unknown>)[bindKey] as any[];
    }

    if (rawHistory.length === 0 && currentValue !== undefined && !isNaN(currentValue)) {
      return [{ value: currentValue, rawDate: new Date() }];
    }

    return rawHistory
      // STROGO FILTRIRANJE: Zadržavamo samo zapise koji pripadaju ovom bindKey-u
      .filter((entry) => {
        if (!entry) return false;
        // Ako je format niz [vrednost, timestamp] (tvoj powerDraw iz baze)
        if (Array.isArray(entry)) return entry.length >= 2;
        // Ako je objekat sa parcijalnom telemetrijom, mora imati bindKey
        if (typeof entry === 'object' && bindKey) {
          return (entry as Record<string, unknown>)[bindKey] !== undefined;
        }
        if (typeof entry === 'number') return true;
        return false;
      })
      .map((entry): ParsedPoint | null => {
        if (Array.isArray(entry) && entry.length >= 2) {
          const val = Number(entry[0]);
          const dateStr = String(entry[1]);
          return { value: isNaN(val) ? (null as any) : val, timestamp: dateStr, rawDate: new Date(dateStr) };
        }
        if (typeof entry === 'object' && entry !== null) {
          const record = entry as Record<string, unknown>;
          const rawVal = bindKey ? record[bindKey] : undefined;
          const val = Number(rawVal);
          const ts = record.timestamp ? String(record.timestamp) : (record.time ? String(record.time) : undefined);
          if (rawVal !== undefined && !isNaN(val)) return { value: val, timestamp: ts, rawDate: ts ? new Date(ts) : new Date() };
        }
        if (typeof entry === 'number' && !isNaN(entry)) return { value: entry, rawDate: new Date() };
        return null;
      })
      .filter((pt): pt is ParsedPoint => pt !== null && pt.value !== null && pt.value !== undefined)
      .sort((a, b) => (a.rawDate?.getTime() ?? 0) - (b.rawDate?.getTime() ?? 0));
  }, [history, bindKey, currentValue]);

  // 2. Vremenski filteri (Preset dugmad)
  const filteredPoints = useMemo(() => {
    if (selectedRange === 'ALL' || parsedPoints.length === 0) return parsedPoints;
    const latestTime = parsedPoints[parsedPoints.length - 1].rawDate?.getTime() || 0;
    const hoursMap = { '1H': 1, '6H': 6, '24H': 24 };
    const cutoff = latestTime - hoursMap[selectedRange as keyof typeof hoursMap] * 60 * 60 * 1000;
    return parsedPoints.filter((pt) => pt.rawDate && pt.rawDate.getTime() >= cutoff);
  }, [parsedPoints, selectedRange]);

  // 3. Priprema podataka sa indeksom za zoom
  const chartData = useMemo(() => {
    return filteredPoints.map((pt, idx) => ({
      index: idx,
      timestamp: pt.rawDate ? pt.rawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : `#${idx + 1}`,
      fullTimestamp: pt.rawDate ? pt.rawDate.toLocaleString([], { hour12: false }) : 'N/A',
      value: pt.value,
    }));
  }, [filteredPoints]);

  const avgValue = useMemo(() => chartData.length > 0 ? Number((chartData.reduce((acc, curr) => acc + curr.value, 0) / chartData.length).toFixed(2)) : 0, [chartData]);

  const handleResetZoom = useCallback(() => {
    setZoomIndex(null);
    setSelectedRange('ALL');
    setRefAreaLeft(null);
    setRefAreaRight(null);
  }, []);

  const handleZoom = () => {
    if (refAreaLeft === null || refAreaRight === null || refAreaLeft === refAreaRight) {
      setRefAreaLeft(null);
      setRefAreaRight(null);
      return;
    }

    let [left, right] = [refAreaLeft, refAreaRight];
    if (left > right) {
      [left, right] = [right, left];
    }

    setZoomIndex({
      left: Math.max(0, Math.floor(left)),
      right: Math.min(chartData.length - 1, Math.ceil(right)),
    });
    setRefAreaLeft(null);
    setRefAreaRight(null);
  };

  if (chartData.length === 0) {
    return (
      <div
        className="dashboard-card"
        style={{
          minHeight: 160,
          display: 'grid',
          placeItems: 'center',
          padding: '16px',
          borderRadius: styles.borderRadius,
          border: styles.cardBorder,
          color: styles.textMuted,
          background: styles.cardBackground,
          fontSize: '13px',
        }}
      >
        No data
      </div>
    );
  }

  const gradientId = `grad-${item.id || bindKey}`;
  const isZoomed = zoomIndex !== null || selectedRange !== 'ALL';

  // Izračunati podaci za prikaz zavise od opsega zumiranja
  const displayedData = zoomIndex
    ? chartData.slice(zoomIndex.left, zoomIndex.right + 1)
    : chartData;

  return (
    <div className="dashboard-card" style={{
      width: '100%', height: '100%', padding: '16px', borderRadius: styles.borderRadius,
      background: styles.cardBackground, border: styles.cardBorder, color: styles.textPrimary,
      display: 'flex', flexDirection: 'column', boxSizing: 'border-box', overflow: 'hidden',
      userSelect: 'none'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>{item.title || bindKey}</h4>
          <span style={{ fontSize: '11px', color: styles.textSecondary }}>
            Avg: {avgValue} {item.unit} {isZoomed && <span style={{ color: styles.primaryColor, marginLeft: '6px' }}>(Zoomed)</span>}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {isZoomed && (
            <button 
              onClick={handleResetZoom} 
              style={{ 
                border: 'none', background: '#ef4444', color: '#fff', padding: '4px 10px', 
                borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 600 
              }}
            >
              Reset Zoom
            </button>
          )}

          <div style={{ display: 'flex', gap: '4px', background: styles.inputBg, padding: '2px', borderRadius: '8px' }}>
            {(['1H', '6H', '24H', 'ALL'] as TimeRangeOption[]).map(range => (
              <button 
                key={range} 
                onClick={() => { setSelectedRange(range); setZoomIndex(null); }} 
                style={{
                  border: 'none', background: selectedRange === range ? styles.primaryColor : 'transparent',
                  color: selectedRange === range ? '#fff' : styles.textSecondary,
                  padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: 600
                }}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ flex: '1 1 0%', minHeight: 210, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={displayedData} // Prosleđen prikaz za zoom!
            margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            onMouseDown={(e: any) => e && e.activeLabel !== undefined && setRefAreaLeft(Number(e.activeLabel))}
            onMouseMove={(e: any) => e && e.activeLabel !== undefined && refAreaLeft !== null && setRefAreaRight(Number(e.activeLabel))}
            onMouseUp={handleZoom}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={styles.primaryColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={styles.primaryColor} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={styles.isDark ? 'rgba(255,255,255,0.05)' : '#eaeaea'} />
            
            <XAxis
              dataKey="index"
              type="number"
              domain={['dataMin', 'dataMax']}
              tickFormatter={(index) => chartData[index]?.timestamp || ''}
              tick={{ fontSize: 10, fill: styles.textMuted }}
              axisLine={false}
              tickLine={false}
              allowDataOverflow
            />
            
            <YAxis
              tick={{ fontSize: 10, fill: styles.textMuted }}
              axisLine={false}
              tickLine={false}
              domain={['auto', 'auto']}
            />

            <Tooltip
              content={({ active, payload }) => active && payload && payload.length ? (
                <div style={{ background: styles.cardBackground, padding: '8px 12px', borderRadius: '8px', border: styles.cardBorder, fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                  <div style={{ color: styles.textSecondary, marginBottom: '2px', fontSize: '11px' }}>{payload[0].payload.fullTimestamp}</div>
                  <div style={{ fontWeight: 600, color: styles.primaryColor }}>{payload[0].value} {item.unit}</div>
                </div>
              ) : null}
            />

            <ReferenceLine y={avgValue} stroke={styles.textMuted} strokeDasharray="3 3" opacity={0.6} />

            <Area
              type="monotone"
              dataKey="value"
              stroke={styles.primaryColor}
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
            />

            {refAreaLeft !== null && refAreaRight !== null && (
              <ReferenceArea
                x1={refAreaLeft}
                x2={refAreaRight}
                strokeOpacity={0.3}
                fill={styles.primaryColor}
                fillOpacity={0.2}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});