import React, { useEffect, useState } from 'react';
import { getDashboardRenderer, registerDashboardRenderer } from "../renderers/rendererRegistry";
import type { DynamicDeviceDashboardProps } from '../types/dashboard.types';
import { validateDashboardConfig } from "../validation/dashboardValidation";
import { getThemeCssVariables, type ThemeMode } from '../theme/dashboardTheme';
import '../app.css';

export type { DynamicDeviceDashboardProps };

export function DynamicDeviceDashboard({
  config,
  telemetry,
  history,
  onCommand,
  disabled,
  schema,
  customRenderers,
  stylePreset = 'dark', // Podržavamo i spoljni preset sa fallback-om na 'dark'
}: DynamicDeviceDashboardProps & { stylePreset?: ThemeMode }) {
  
  // Inicijalizujemo stanje teme preko prosleđenog stylePreset-a ili podrazumevanog 'dark'
  const [themeMode, setThemeMode] = useState<ThemeMode>(stylePreset);

  // Dohvatamo mapirane CSS varijable na osnovu aktivne teme
  const cssVariables = getThemeCssVariables(themeMode);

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
        className="dashboard-container"
        style={{
          ...cssVariables,
          padding: '16px',
          border: '1px solid #ef4444',
          borderRadius: 'var(--theme-radius, 12px)',
          color: '#ef4444',
          background: 'var(--theme-card-bg, #1e1e24)',
          fontFamily: 'var(--theme-font, inherit)',
        }}
      >
        {validationError}
      </div>
    );
  }

  return (
    <div
      className="dashboard-container"
      style={{
        ...cssVariables, // Injektujemo sve CSS varijable za izabranu temu
        background: 'var(--theme-bg, #121216)',
        color: 'var(--theme-text-primary, #fff)',
        fontFamily: 'var(--theme-font, inherit)',
        padding: '16px',
        borderRadius: 'var(--theme-radius, 12px)',
        minHeight: '100%',
        boxSizing: 'border-box',
        transition: 'background 0.3s ease, color 0.3s ease',
      }}
    >
      {/* Selektor Tema */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '16px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--theme-text-primary)' }}>Theme:</span>
        {[
          'dark', 'light', 'enterprise', 'nord', 'emerald', 'amber', 'glass', 'cyberpunk', 'minimalist'
        ].map((theme) => (
          <button
            key={theme}
            onClick={() => setThemeMode(theme as ThemeMode)}
            style={{
              padding: '8px 14px',
              borderRadius: '20px',
              border: themeMode === theme ? `2px solid var(--theme-primary, #3b82f6)` : 'var(--theme-card-border, 1px solid #333)',
              background: themeMode === theme ? 'var(--theme-primary, #3b82f6)' : 'var(--theme-card-bg, #1e1e24)',
              color: themeMode === theme ? 'var(--theme-btn-color, #fff)' : 'var(--theme-text-primary, #fff)',
              cursor: 'pointer',
              fontWeight: 600,
              fontFamily: 'inherit',
              transition: 'all 0.2s ease',
              fontSize: '12px',
            }}
          >
            {theme}
          </button>
        ))}
      </div>

      {/* Renderovanje Sekcija */}
      {config.sections.map((section) => (
        <section key={section.id} style={{ marginBottom: 'var(--theme-space-lg, 24px)' }}>
          {section.title && (
            <h2
              style={{
                color: 'var(--theme-text-primary)',
                fontSize: '18px',
                marginBottom: 'var(--theme-space-md, 12px)',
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
              gap: 'var(--theme-space-md, 16px)',
            }}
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

              if (!rendererStrategy) {
                return (
                  <div
                    key={item.id}
                    className="dashboard-card"
                    style={{
                      gridColumn: `span ${colSpan}`,
                      padding: 'var(--theme-space-md, 16px)',
                      background: 'var(--theme-card-bg, #1e1e24)',
                      border: 'var(--theme-card-border, 1px solid #333)',
                      borderRadius: 'var(--theme-radius, 12px)',
                      color: 'var(--theme-text-muted, #888)',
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
                    className="dashboard-card"
                    style={{
                      gridColumn: `span ${colSpan}`,
                      padding: 'var(--theme-space-md, 16px)',
                      background: 'var(--theme-card-bg, #1e1e24)',
                      border: '1px solid #ef4444',
                      borderRadius: 'var(--theme-radius, 12px)',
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
                    stylePreset:themeMode, // Prosleđujemo trenutnu temu u render strategije ukoliko je očekuju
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