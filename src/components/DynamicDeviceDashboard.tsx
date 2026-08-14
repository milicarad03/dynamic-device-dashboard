import { getDashboardRenderer } from "../renderers/rendererRegistry";

import type {
  DashboardCommandHandler,
  DashboardConfig,
} from '../types/dashboard.types';

export interface DynamicDeviceDashboardProps {
  deviceId: string;
  config: DashboardConfig;
  telemetry: Record<string, unknown>;
  history?: unknown;
  onCommand?: DashboardCommandHandler;
  disabled?: boolean;
}

export function DynamicDeviceDashboard({
  config,
  telemetry,
  history,
  onCommand,
  disabled,
}: DynamicDeviceDashboardProps) {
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
                    Unsupported component:{' '}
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
  