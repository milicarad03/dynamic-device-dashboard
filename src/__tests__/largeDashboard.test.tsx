import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { DynamicDeviceDashboard } from '../components/DynamicDeviceDashboard';
import { validateDashboardConfig } from '../validation/dashboardValidation';
import {
  LARGE_DASHBOARD_BINDINGS,
  LARGE_DASHBOARD_CONFIG,
  LARGE_DASHBOARD_HISTORY,
  LARGE_DASHBOARD_SCHEMA,
  LARGE_DASHBOARD_TELEMETRY,
} from './fixtures/largeDashboard.fixture';

afterEach(cleanup);

const getGridItem = (title: string): HTMLElement => {
  const item = screen.getByText(title).closest('.dashboard-grid-item');

  if (!(item instanceof HTMLElement)) {
    throw new Error(`Dashboard grid item was not found for: ${title}`);
  }

  return item;
};

describe('large dashboard layout', () => {
  it('renders 20 components across multiple sections and column spans', () => {
    expect(
      validateDashboardConfig(LARGE_DASHBOARD_CONFIG, {
        availableBindings: LARGE_DASHBOARD_BINDINGS,
        schema: LARGE_DASHBOARD_SCHEMA,
      }),
    ).toBeNull();

    const { container } = render(
      <DynamicDeviceDashboard
        deviceId="large-dashboard-device"
        config={LARGE_DASHBOARD_CONFIG}
        telemetry={LARGE_DASHBOARD_TELEMETRY}
        history={LARGE_DASHBOARD_HISTORY}
        availableBindings={LARGE_DASHBOARD_BINDINGS}
        schema={LARGE_DASHBOARD_SCHEMA}
        onCommand={vi.fn()}
      />,
    );

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByText(/UNKNOWN_RENDERER/)).toBeNull();
    expect(screen.queryByText(/RENDERER_CONFIG_ERROR/)).toBeNull();

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    expect(container.querySelectorAll('.dashboard-section')).toHaveLength(4);
    expect(container.querySelectorAll('.dashboard-grid-item')).toHaveLength(20);

    const grids = Array.from(
      container.querySelectorAll<HTMLElement>('.dashboard-grid'),
    );

    expect(
      grids.map((grid) =>
        grid.style.getPropertyValue('--dashboard-columns'),
      ),
    ).toEqual(['4', '6', '6', '4']);

    expect(getGridItem('Ambient Temperature').style.gridColumn).toBe(
      'span 1',
    );
    expect(getGridItem('Current Draw').style.gridColumn).toBe('span 2');
    expect(getGridItem('Target Flow').style.gridColumn).toBe('span 3');
    expect(
      getGridItem('Motor Temperature Trend').style.gridColumn,
    ).toBe('span 4');

    expect(container.querySelectorAll('table')).toHaveLength(2);
    expect(screen.getAllByRole('spinbutton')).toHaveLength(2);
    expect(container.querySelectorAll('.recharts-responsive-container')).toHaveLength(2);
  });
});
