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
import { MetricRenderer } from '../renderers/MetricRenderer';
import type { DashboardItem } from '../types/dashboard.types';

afterEach(cleanup);

const renderMetric = (value: unknown) => {
  const item: DashboardItem = {
    id: 'metric',
    component: 'value-card',
    bind: 'value',
    title: 'Current Value',
  };

  return render(
    <MetricRenderer
      item={item}
      telemetry={{ value }}
    />,
  );
};

describe('MetricRenderer', () => {
  it.each<[unknown, string]>([
    [0, '0'],
    [false, 'false'],
  ])('renders %s as a real value', (value, expectedText) => {
    renderMetric(value);

    expect(screen.getByText(expectedText)).toBeDefined();
    expect(screen.getByText('LIVE')).toBeDefined();
    expect(screen.queryByText('N/A')).toBeNull();
  });

  it.each([undefined, null])(
    'renders N/A when telemetry value is %s',
    (value) => {
      renderMetric(value);

      expect(screen.getByText('N/A')).toBeDefined();
      expect(screen.queryByText('LIVE')).toBeNull();
    },
  );
});
