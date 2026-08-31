import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DynamicDeviceDashboard } from '../components/DynamicDeviceDashboard';
import type {
  DashboardConfig,
  DashboardRendererProps,
} from '../types/dashboard.types';

afterEach(cleanup);

const config: DashboardConfig = {
  sections: [
    {
      id: 'custom-section',
      columns: 1,
      items: [
        {
          id: 'custom-item',
          component: 'custom-test',
        },
      ],
    },
  ],
};

const CustomRenderer = (_props: DashboardRendererProps) => (
  <div>Custom renderer content</div>
);

describe('custom dashboard renderers', () => {
  it('renders a custom renderer on the initial render', () => {
    render(
      <DynamicDeviceDashboard
        deviceId="custom-renderer-device"
        config={config}
        telemetry={{}}
        customRenderers={[
          {
            type: 'custom-test',
            renderer: CustomRenderer,
          },
        ]}
      />,
    );

    expect(screen.getByText('Custom renderer content')).toBeDefined();
    expect(screen.queryByText(/UNKNOWN_RENDERER/)).toBeNull();
  });
});
