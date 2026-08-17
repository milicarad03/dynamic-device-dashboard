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
     .sort(
      (a, b) =>
      new Date(String(b.timestamp)).getTime() -
      new Date(String(a.timestamp)).getTime(),
      )
    .slice(0,10);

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
            <th>
            {item.bind}
            {item.unit
              ? ` (${item.unit})`
              : ''}
          </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>
                {row.timestamp
                  ? new Date(
                      String(row.timestamp),
                    ).toLocaleString()
                  : ''}
              </td>

              <td>
                {row[item.bind ?? ''] === undefined
                  ? 'N/A'
                  : `${String(row[item.bind ?? ''])}${
                      item.unit ? ` ${item.unit}` : ''
                    }`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}