import type { ComponentType } from 'react';

import type {
  DashboardComponentType,
  DashboardRendererProps,
} from '../types/dashboard.types';

import { MetricRenderer } from './MetricRenderer';
import { LineChartRenderer } from './LineChartRenderer';
import { TableRenderer } from './TableRenderer';
import { SwitchRenderer } from './SwitchRenderer';
import { NumericInputRenderer } from './NumericInputRenderer';
import { CommandFormRenderer } from './CommandFormRenderer';

export type DashboardRenderer =
  ComponentType<DashboardRendererProps>;

const rendererRegistry = new Map<
  DashboardComponentType,
  DashboardRenderer
>();

rendererRegistry.set(
  'value-card',
  MetricRenderer,
);

rendererRegistry.set(
  'line-chart',
  LineChartRenderer,
);

rendererRegistry.set(
  'table',
  TableRenderer,
);

rendererRegistry.set(
  'switch',
  SwitchRenderer,
);

rendererRegistry.set(
  'numeric-input',
  NumericInputRenderer,
);
rendererRegistry.set(
  'command-form',
  CommandFormRenderer,
);
export function registerDashboardRenderer(
  component: DashboardComponentType,
  renderer: DashboardRenderer,
): void {
  rendererRegistry.set(component, renderer);
}

export function getDashboardRenderer(
  component: DashboardComponentType,
): DashboardRenderer | undefined {
  return rendererRegistry.get(component);
}

export { rendererRegistry };