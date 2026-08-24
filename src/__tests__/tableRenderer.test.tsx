import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import {
  cleanup,
  render,
  screen,
} from '@testing-library/react';
import { TableRenderer } from '../renderers/TableRenderer';
import type { DashboardItem } from '../types/dashboard.types';

const item: DashboardItem = {
  id: 'flow-table',
  component: 'table',
  bind: 'flowRate',
  title: 'Flow History',
  unit: 'L/min',
};

afterEach(cleanup);

describe('TableRenderer', () => {
  it('renders tuple values including zero and false', () => {
    render(
      <TableRenderer
        item={item}
        telemetry={{
          flowRate: [
            [0, '2026-08-23T10:00:00.000Z'],
            [false, '2026-08-23T10:01:00.000Z'],
          ],
        }}
      />,
    );

    expect(screen.getByText('0')).toBeDefined();
    expect(screen.getByText('false')).toBeDefined();
    expect(screen.queryByText('N/A')).toBeNull();
  });

  it('uses object history when direct tuple data is unavailable', () => {
    render(
      <TableRenderer
        item={item}
        telemetry={{}}
        history={[
          {
            flowRate: 25,
            timestamp: '2026-08-23T10:00:00.000Z',
          },
        ]}
      />,
    );

    expect(screen.getByText('25')).toBeDefined();
  });

  it('ignores malformed tuple data without crashing', () => {
    render(
      <TableRenderer
        item={item}
        telemetry={{
          flowRate: [
            [],
            ['missing timestamp'],
            null,
          ],
        }}
      />,
    );

    expect(
      screen.getByText('No telemetry recorded'),
    ).toBeDefined();
  });
});
