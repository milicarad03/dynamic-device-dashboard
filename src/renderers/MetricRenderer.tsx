import type { DashboardRendererProps } from '../types/dashboard.types';

export function MetricRenderer({
  item,
  telemetry,
}: DashboardRendererProps) {
  if (!item.bind) {
    return (
      <div>
        <strong>{item.title ?? item.id}</strong>
        <div>Missing data binding</div>
      </div>
    );
  }

  const value = telemetry[item.bind];

  return (
    <div>
      <strong>{item.title ?? item.id}</strong>

      <div>
      {value === undefined || value === null
        ? 'N/A'
        : `${String(value)}${item.unit ? ` ${item.unit}` : ''}`}
    </div>
    </div>
  );
}