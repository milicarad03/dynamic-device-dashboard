import type { DashboardRendererProps } from '../types/dashboard.types';

export function TableRenderer({
  item,
  history,
}: DashboardRendererProps) {

  if (!Array.isArray(history)) {
    return <div>No history data</div>;
  }

  const rows = history
    .filter(
     (entry): entry is Record<string, unknown> =>
        typeof entry === 'object' && entry !== null && item.bind !== undefined && entry[item.bind] !== undefined )
    .slice(-10);

  if (rows.length === 0) {
    return <div>No table data available</div>;
  }

  return (
    <div>
      <strong>{item.title ?? item.id}</strong>

      <table
        style={{
          width: '100%',
          marginTop: '12px',
          borderCollapse: 'collapse',
        }}
      >
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>{item.bind}</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>
                {String(row.timestamp ?? '')}
              </td>

              <td>
                {String(
                  row[item.bind ?? ''] ?? 'N/A',
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}