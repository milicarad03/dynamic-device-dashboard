import React, { useEffect, useState } from 'react';
import { getDashboardRenderer, registerDashboardRenderer } from '../renderers/rendererRegistry';
import type { DynamicDeviceDashboardProps } from '../types/dashboard.types';
import { validateDashboardConfig } from '../validation/dashboardValidation';
import { getThemeCssVariables, type ThemeMode } from '../theme/dashboardTheme';
import '../app.css';

export type { DynamicDeviceDashboardProps };

const selectableThemes: Array<{
  mode: ThemeMode;
  label: string;
}> = [
  { mode: 'dark', label: 'Dark' },
  { mode: 'light', label: 'Light' },
  { mode: 'enterprise', label: 'Enterprise' },
  { mode: 'nord', label: 'Nord' },
  { mode: 'emerald', label: 'Emerald' },
  { mode: 'amber', label: 'Amber' },
  { mode: 'glass', label: 'Glass' },
  { mode: 'cyberpunk', label: 'Cyberpunk' },
  { mode: 'minimalist', label: 'Minimalist' },
];

export function DynamicDeviceDashboard({
  deviceId,
  config,
  telemetry,
  history,
  onCommand,
  disabled,
  schema,
  availableBindings,
  customRenderers,
  stylePreset = 'dark',
}: DynamicDeviceDashboardProps & { stylePreset?: ThemeMode }) {
  const [themeMode, setThemeMode] = useState<ThemeMode>(stylePreset);
  const cssVariables = getThemeCssVariables(themeMode);

  useEffect(() => {
    setThemeMode(stylePreset);
  }, [stylePreset]);

  useEffect(() => {
    if (customRenderers && Array.isArray(customRenderers)) {
      customRenderers.forEach(({ type, renderer }) => {
        registerDashboardRenderer(type, renderer);
      });
    }
  }, [customRenderers]);

  const validationError = validateDashboardConfig(config, {
    schema,
    availableBindings,
  });

  if (validationError) {
    return (
      <div className="dashboard-validation-error" style={cssVariables} role="alert">
        {validationError}
      </div>
    );
  }

  return (
    <div
      className="dashboard-container"
      data-theme={themeMode}
      style={cssVariables}
    >
      <div className="dashboard-toolbar">
        <div className="dashboard-device-context">
          <span
            className={`dashboard-live-dot ${disabled ? 'is-offline' : ''}`}
            aria-hidden="true"
          />
          <span className="dashboard-device-copy">
            <span className="dashboard-device-label">Telemetry source</span>
            <strong className="dashboard-device-id" title={deviceId}>{deviceId}</strong>
          </span>
          <span className={`dashboard-connection-badge ${disabled ? 'is-offline' : ''}`}>
            {disabled ? 'Offline' : 'Live'}
          </span>
        </div>

        <div className="dashboard-theme-switcher" role="group" aria-label="Dashboard theme">
          {selectableThemes.map(({ mode, label }) => (
            <button
              key={mode}
              type="button"
              className={`dashboard-theme-button ${themeMode === mode ? 'is-active' : ''}`}
              aria-pressed={themeMode === mode}
              onClick={() => setThemeMode(mode)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {config.sections.map((section) => (
        <section key={section.id} className="dashboard-section">
          {section.title && (
            <h2 className="dashboard-section-heading">{section.title}</h2>
          )}

          <div
            className="dashboard-grid"
            style={{ '--dashboard-columns': section.columns } as React.CSSProperties}
          >
            {section.items.map((item) => {
              if (item.visibleWhen) {
                const currentValue = telemetry?.[item.visibleWhen.bind];

                if (currentValue !== item.visibleWhen.equals) {
                  return null;
                }
              }

              const rendererStrategy = getDashboardRenderer(item.component);
              const colSpan = Math.min(Math.max(item.colSpan ?? 1, 1), section.columns);
              const itemStyle = { gridColumn: `span ${colSpan}` };

              if (!rendererStrategy) {
                return (
                  <div
                    key={item.id}
                    className="dashboard-grid-item dashboard-card"
                    style={itemStyle}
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
                    className="dashboard-grid-item dashboard-validation-error"
                    style={itemStyle}
                    role="alert"
                  >
                    RENDERER_CONFIG_ERROR: {strategyError}
                  </div>
                );
              }

              return (
                <div key={item.id} className="dashboard-grid-item" style={itemStyle}>
                  {rendererStrategy.render({
                    item,
                    telemetry,
                    history,
                    onCommand,
                    disabled,
                    schema,
                    stylePreset: themeMode,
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