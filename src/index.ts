// Glavna dashboard komponenta i njeni props-i
export { DynamicDeviceDashboard } from './components/DynamicDeviceDashboard';
export type { DynamicDeviceDashboardProps } from './components/DynamicDeviceDashboard';

// Registar renderera i funkcije za registraciju
export {
  rendererRegistry,
  registerDashboardRenderer,
  getDashboardRenderer,
} from './renderers/rendererRegistry';

// Bazna apstraktna klasa za kreiranje custom renderera
export { BaseDashboardRenderer } from './renderers/BaseDashboardRenderer';

// Built-in React komponente (za direktno ponovno korišćenje po potrebi)
export { MetricRenderer } from './renderers/MetricRenderer';
export { LineChartRenderer } from './renderers/LineChartRenderer';
export { TableRenderer } from './renderers/TableRenderer';
export { SwitchRenderer } from './renderers/SwitchRenderer';
export { NumericInputRenderer } from './renderers/NumericInputRenderer';
export { CommandFormRenderer } from './renderers/CommandFormRenderer';

// Built-in Strategije (ValueCardRendererStrategy, LineChartRendererStrategy, itd.)
export * from './renderers/builtInRenderers';

// Svi TypeScript tipovi (uključujući novi CustomRendererRegistration)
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