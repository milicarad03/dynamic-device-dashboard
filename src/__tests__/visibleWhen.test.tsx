import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DynamicDeviceDashboard } from '../components/DynamicDeviceDashboard';
import { DashboardConfig } from '../types/dashboard.types';

describe('visibleWhen', () => {
  const config : DashboardConfig= {
    sections: [
      {
        id: 'overview',
        title: 'Overview',
        columns: 2,
        items: [
          {
            id: 'temperature',
            component: 'value-card',
            bind: 'temperature',
            title: 'Temperature',
          },
          {
            id: 'visible-test',
            component: 'value-card',
            bind: 'temperature',
            title: 'VISIBLE ONLY WHEN LED IS ON',
            visibleWhen: {
              bind: 'led',
              equals: true,
            },
          },
        ],
      },
    ],
  };

  it('hides component when visibleWhen condition is false', () => {
    render(
      <DynamicDeviceDashboard
        deviceId="device-1"
        config={config}
        telemetry={{
          temperature: 25,
          led: false,
        }}
      />,
    );

    expect(
      screen.queryByText('VISIBLE ONLY WHEN LED IS ON'),
    ).toBeNull();
  });

  it('shows component when visibleWhen condition is true', () => {
    render(
      <DynamicDeviceDashboard
        deviceId="device-1"
        config={config}
        telemetry={{
          temperature: 25,
          led: true,
        }}
      />,
    );

    expect(
      screen.getByText('VISIBLE ONLY WHEN LED IS ON'),
    ).toBeDefined();
  });
});