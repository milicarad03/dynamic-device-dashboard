import React, { useEffect } from 'react';
import { getDashboardRenderer, registerDashboardRenderer } from "../renderers/rendererRegistry";
import type { DynamicDeviceDashboardProps } from '../types/dashboard.types';
import { validateDashboardConfig } from "../validation/dashboardValidation";
import { getThemeStyles } from '../theme/dashboardTheme';

export type { DynamicDeviceDashboardProps };

export function DynamicDeviceDashboard({
  config,
  telemetry,
  history,
  onCommand,
  disabled,
  schema,
  customRenderers,
  stylePreset = 'default', // 1. Dodat stylePreset sa podrazumevanom vrednošću
}: DynamicDeviceDashboardProps) {
  // Dobavljanje izračunatih stilova na osnovu prosleđenog preset-a
  const styles = getThemeStyles(stylePreset);

  useEffect(() => {
    if (customRenderers && Array.isArray(customRenderers)) {
      customRenderers.forEach(({ type, renderer }) => {
        registerDashboardRenderer(type, renderer);
      });
    }
  }, [customRenderers]);

  const validationError = validateDashboardConfig(config);

  if (validationError) {
    return (
      <div
        style={{
          padding: '16px',
          border: '1px solid #ef4444',
          borderRadius: styles.borderRadius,
          color: '#ef4444',
          background: styles.cardBackground,
        }}
      >
        {validationError}
      </div>
    );
  }

  return (
    <div
      style={{
        background: styles.background,
        color: styles.textPrimary,
        padding: '16px',
        borderRadius: styles.borderRadius,
        transition: 'background 0.3s ease',
      }}
    >
      {config.sections.map((section) => (
        <section key={section.id} style={{ marginBottom: '24px' }}>
          {section.title && (
            <h2
              style={{
                color: styles.textPrimary,
                fontSize: '18px',
                marginBottom: '16px',
                fontWeight: 600,
              }}
            >
              {section.title}
            </h2>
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
                if (currentValue !== item.visibleWhen.equals) {
                  return null;
                }
              }

              const rendererStrategy = getDashboardRenderer(item.component);
              const colSpan = Math.min(
                Math.max(item.colSpan ?? 1, 1),
                section.columns,
              );

              if (!rendererStrategy) {
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumn: `span ${colSpan}`,
                      padding: '12px',
                      background: styles.cardBackground,
                      border: styles.cardBorder,
                      borderRadius: styles.borderRadius,
                      color: styles.textMuted,
                    }}
                  >
                    UNKNOWN_RENDERER: {item.component}
                  </div>
                );
              }

              const strategyError = rendererStrategy.validate(item);
              if (strategyError) {
                return (
                  <div
                    key={item.id}
                    style={{
                      gridColumn: `span ${colSpan}`,
                      padding: '12px',
                      background: styles.cardBackground,
                      border: '1px solid #ef4444',
                      borderRadius: styles.borderRadius,
                      color: '#ef4444',
                    }}
                  >
                    RENDERER_CONFIG_ERROR: {strategyError}
                  </div>
                );
              }

              return (
                <div key={item.id} style={{ gridColumn: `span ${colSpan}` }}>
                  {rendererStrategy.render({
                    item,
                    telemetry,
                    history,
                    onCommand,
                    disabled,
                    schema,
                    stylePreset, // 2. Prosleđivanje stylePreset-a u render strategiju
                  })}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}