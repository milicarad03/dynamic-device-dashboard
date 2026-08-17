import type { DashboardRendererProps } from '../types/dashboard.types';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export function LineChartRenderer({
  item,
  history,
}: DashboardRendererProps) {
  if (!item.bind) {
    return <div>Missing data binding</div>;
  }

  if (!Array.isArray(history)) {
    return <div>No history data</div>;
  }

  const chartData = history
    .filter(
      (entry): entry is Record<string, unknown> =>
        typeof entry === 'object' &&
        entry !== null,
    )
    .map((entry) => ({
      timestamp:
        entry.timestamp
          ? new Date(
              String(entry.timestamp),
            ).toLocaleTimeString()
          : '',
      value:
        typeof entry[item.bind!] === 'number'
          ? (entry[item.bind!] as number)
          : null,
    }))
    .filter((entry) => entry.value !== null);

  if (chartData.length === 0) {
    return <div>No chart data available</div>;
  }

  return (
    <div>
      <strong>{item.title ?? item.id}</strong>

      <div
        style={{
          width: '100%',
          height: 250,
          marginTop: '12px',
        }}
      >
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <XAxis dataKey="timestamp" hide />
            <YAxis
                tickFormatter={(value) =>
                  item.unit
                    ? `${value} ${item.unit}`
                    : String(value)
                }
              />
            <Tooltip
              formatter={(value) =>
                item.unit
                  ? [`${value} ${item.unit}`, item.title]
                  : [value, item.title]
              }
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00bcd4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}