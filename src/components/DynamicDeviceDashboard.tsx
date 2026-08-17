import { getDashboardRenderer } from "../renderers/rendererRegistry";

import type {
  DashboardCommandHandler,
  DashboardConfig,
} from '../types/dashboard.types';
import { validateDashboardConfig } from "../validation/dashboardValidation";
export interface DynamicDeviceDashboardProps {
  deviceId: string;
  config: DashboardConfig;
  telemetry: Record<string, unknown>;
  history?: unknown;
  onCommand?: DashboardCommandHandler;
  disabled?: boolean;
  schema?: Record<string, any>;
}

export function DynamicDeviceDashboard({
  config,
  telemetry,
  history,
  onCommand,
  disabled,
  schema,
}: DynamicDeviceDashboardProps) {

 const validationError =
  validateDashboardConfig(config);

if (validationError) {
    return (
      <div
        style={{
          padding: '16px',
          border: '1px solid #ef4444',
          borderRadius: '8px',
          color: '#ef4444',
        }}
      >
        {validationError}
      </div>
    );
  }

  return (
    <div>
      {config.sections.map((section) => (
        <section
          key={section.id}
          style={{ marginBottom: '24px' }}
        >
          {section.title && (
            <h2>{section.title}</h2>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${section.columns}, minmax(0, 1fr))`,
              gap: '16px',
            }}
          >
            {section.items.map((item) => {
                if (item.visibleWhen) {
                const currentValue = telemetry[item.visibleWhen.bind];
                if ( currentValue !== item.visibleWhen.equals) {
                return null;
                }

                }
              const Renderer =
                getDashboardRenderer(
                  item.component,
                );

              const colSpan = Math.min(
                Math.max(item.colSpan ?? 1, 1),
                section.columns,
              );

              if (!Renderer) {
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumn: `span ${colSpan}`,
                                          }}
                  >
                    UNKNOWN_RENDERER:
                    {' '}
                    {item.component}
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  style={{
                    gridColumn: `span ${colSpan}`,
                  }}
                >
                  <Renderer
                    item={item}
                    telemetry={telemetry}
                    history={history}
                    onCommand={onCommand}
                    disabled={disabled}
                    schema={schema}
                  />
                                  </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
  