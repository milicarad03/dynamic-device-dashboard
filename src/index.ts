// src/index.ts

// 1. Uvoz CSS-a za automatsku injekciju
import './app.css';

// 2. Glavna dashboard komponenta
export { DynamicDeviceDashboard } from './components/DynamicDeviceDashboard';
export type { DynamicDeviceDashboardProps } from './components/DynamicDeviceDashboard';

// 3. Built-in React komponente
export { MetricRenderer } from './renderers/MetricRenderer';
export { LineChartRenderer } from './renderers/LineChartRenderer';
export { TableRenderer } from './renderers/TableRenderer';
export { SwitchRenderer } from './renderers/SwitchRenderer';
export { NumericInputRenderer } from './renderers/NumericInputRenderer';
export { CommandFormRenderer } from './renderers/CommandFormRenderer';

// 4. Izvoz SVIH tipova kao TYPE (TypeScript ih briše iz builda, pa ne smetaju Vite-u)

export type {
  BuiltInDashboardComponentType,
  DashboardComponentType,
  DashboardItem,
  DashboardSection,
  DashboardConfig,
  DashboardRendererProps,
  DashboardCommandHandler,
  DashboardVisibilityCondition,
  CustomRendererRegistration,
} from './types/dashboard.types';
export { BaseDashboardRenderer } from './renderers/BaseDashboardRenderer';