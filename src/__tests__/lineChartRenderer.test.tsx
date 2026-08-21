import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { LineChartRenderer } from '../renderers/LineChartRenderer';
import type { DashboardItem } from '../types/dashboard.types';

describe('LineChartRenderer', () => {
  const mockItem: DashboardItem = {
    id: 'chart-1',
    component: 'line-chart',
    title: 'Power Draw',
    bind: 'powerDraw',
    unit: 'kW',
  };

  const mockHistory = [
    [100, '2026-08-20T10:00:00Z'],
    [150, '2026-08-20T10:01:00Z'],
    [200, '2026-08-20T10:02:00Z'],
  ];

  it('should render correctly with title, unit, and average value', () => {
    render(
      <LineChartRenderer
        item={mockItem}
        telemetry={{}}
        history={mockHistory}
      />
    );

    // Provera da li se prikazuje naziv (title)
    expect(screen.getByText('Power Draw')).toBeDefined();

    // Provera da li se prikazuje izračunati prosek (za 100, 150, 200 prosek je 150)
    expect(screen.getByText(/Avg: 150 kW/i)).toBeDefined();

    // Provera prisustva dugmadi za opsege (1H, 6H, 24H, ALL)
    expect(screen.getByText('ALL')).toBeDefined();
    expect(screen.getByText('1H')).toBeDefined();
  });

  it('should render "No data" message when history is empty', () => {
    render(
      <LineChartRenderer
        item={mockItem}
        telemetry={{}}
        history={[]}
      />
    );

    expect(screen.getByText('No data')).toBeDefined();
  });
});