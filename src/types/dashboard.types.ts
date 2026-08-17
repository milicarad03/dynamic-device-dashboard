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
  
}