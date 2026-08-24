import type { ComponentType } from 'react';
import type { BaseDashboardRenderer } from '../renderers/BaseDashboardRenderer';
import type { ThemeMode } from '../theme/dashboardTheme';
export type BuiltInDashboardComponentType =
  | 'value-card'
  | 'line-chart'
  | 'table'
  | 'numeric-input'
  | 'switch'
  | 'command-form';



export type DashboardComponentType =
  | BuiltInDashboardComponentType
  | (string & {});

export type DashboardCommandHandler = (
  command: string,
  payload: Record<string, unknown>,
) => Promise<void> | void;

export interface DashboardVisibilityCondition {
  bind: string;
  equals: unknown;
}

export interface DashboardItem {
  id: string;
  component: DashboardComponentType;

  bind?: string;
  title?: string;

  colSpan?: number;

  command?: string;
  commandField?: string;

  min?: number;
  max?: number;
  step?: number;

  visibleWhen?: DashboardVisibilityCondition;
  unit?: string;
  onValue?: unknown;
  offValue?: unknown;
}

export interface DashboardSection {
  id: string;
  title?: string;
  columns: number;
  items: DashboardItem[];
}

export interface DashboardConfig {
  sections: DashboardSection[];
}

export interface DashboardRendererProps {
  item: DashboardItem;
  telemetry: Record<string, unknown>;
  history?: unknown;
  onCommand?: DashboardCommandHandler;
  disabled?: boolean;
  schema?: Record<string, any>;
  stylePreset?: ThemeMode; 
}

export interface CustomRendererRegistration {
  type: DashboardComponentType;
  renderer: BaseDashboardRenderer | ComponentType<DashboardRendererProps>;
}

export interface DynamicDeviceDashboardProps {
  deviceId: string;
  config: DashboardConfig;
  telemetry: Record<string, unknown>;
  history?: unknown;
  onCommand?: DashboardCommandHandler;
  disabled?: boolean;
  schema?: Record<string, any>;
  availableBindings?: readonly string[];
  customRenderers?: CustomRendererRegistration[];
  stylePreset?: ThemeMode; 
}