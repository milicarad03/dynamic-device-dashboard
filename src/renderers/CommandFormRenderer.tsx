import { useMemo, useState } from 'react';
import type { DashboardRendererProps } from '../types/dashboard.types';
import { getThemeStyles, type ThemeMode } from '../theme/dashboardTheme';

function buildInitialData(schema: any): any {
  if (!schema) return null;
  if (schema.type === 'object') {
    const result: Record<string, any> = {};
    Object.entries(schema.properties ?? {}).forEach(([key, value]) => {
      result[key] = buildInitialData(value);
    });
    return result;
  }
  if (schema.enum?.length) return schema.enum[0];
  if (schema.type === 'number' || schema.type === 'integer') return schema.minimum ?? 0;
  return '';
}

function setByPath(obj: any, path: string, value: any) {
  const clone = structuredClone(obj);
  const parts = path.split('.');
  let current = clone;
  while (parts.length > 1) {
    const key = parts.shift()!;
    if (!current[key]) current[key] = {};
    current = current[key];
  }
  current[parts[0]] = value;
  return clone;
}

function getByPath(obj: any, path: string) {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

export function CommandFormRenderer({
  item,
  schema,
  onCommand,
  disabled,
  stylePreset = 'dark',
  themeMode,
}: DashboardRendererProps & { themeMode?: ThemeMode }) {
  const styles = getThemeStyles(themeMode ?? stylePreset);

  const commandSchema = schema?.commands?.[item.command ?? '']?.payload;
  const initialData = useMemo(() => buildInitialData(commandSchema), [commandSchema]);
  const [formData, setFormData] = useState(initialData);

  const fields = useMemo(() => {
    if (!commandSchema?.properties) return [];
    return Object.entries(commandSchema.properties);
  }, [commandSchema]);

  const updateField = (path: string, value: any) => {
    setFormData((prev: any) => setByPath(prev, path, value));
  };

  const renderField = (name: string, field: any, path = name): React.ReactNode => {
    if (field.enum) {
      return (
        <div key={path} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--theme-space-sm, 6px)' }}>
          <label style={{ fontSize: '12px', fontWeight: 500, color: styles.textSecondary }}>{name}</label>
          <select
            disabled={disabled}
            value={getByPath(formData, path) ?? ''}
            onChange={(e) => updateField(path, e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
              background: styles.inputBg,
              border: styles.inputBorder,
              color: styles.inputColor,
              outline: 'none',
              fontFamily: 'inherit',
            }}
          >
            {field.enum.map((value: string) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </div>
      );
    }

   if (field.type === 'number' || field.type === 'integer') {
      const hasMin = typeof field.minimum === 'number';
      const hasMax = typeof field.maximum === 'number';

      return (
        <div key={path} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--theme-space-sm, 6px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '12px', fontWeight: 500, color: styles.textSecondary }}>{name}</label>
            {/* Prikaz opsega u zaglavlju labele */}
            {(hasMin || hasMax) && (
              <span style={{ fontSize: '10px', color: styles.textSecondary, opacity: 0.7 }}>
                {hasMin && hasMax ? `(${field.minimum} - ${field.maximum})` : hasMin ? `(min: ${field.minimum})` : `(max: ${field.maximum})`}
              </span>
            )}
          </div>
          <input
            type="number"
            disabled={disabled}
            min={field.minimum}
            max={field.maximum}
            value={getByPath(formData, path) ?? ''}
            onChange={(e) =>
              updateField(path, field.type === 'integer' ? parseInt(e.target.value, 10) : Number(e.target.value))
            }
            style={{
              padding: '8px 12px',
              borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
              background: styles.inputBg,
              border: styles.inputBorder,
              color: styles.inputColor,
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
        </div>
      );
    }

    // Dodato da ne fali obican string input ukoliko se pojavi u šemi
    if (field.type === 'string' || !field.type) {
      return (
        <div key={path} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--theme-space-sm, 6px)' }}>
          <label style={{ fontSize: '12px', fontWeight: 500, color: styles.textSecondary }}>{name}</label>
          <input
            type="text"
            disabled={disabled}
            value={getByPath(formData, path) ?? ''}
            onChange={(e) => updateField(path, e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
              background: styles.inputBg,
              border: styles.inputBorder,
              color: styles.inputColor,
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
        </div>
      );
    }

    if (field.type === 'object') {
      return (
        <fieldset
          key={path}
          style={{
            padding: 'var(--theme-space-md, 12px)',
            borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
            border: styles.inputBorder,
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--theme-space-md, 12px)',
          }}
        >
          <legend style={{ fontSize: '12px', color: styles.primaryColor, padding: '0 6px' }}>{name}</legend>
          {Object.entries(field.properties ?? {}).map(([childName, child]) =>
            renderField(childName, child, `${path}.${childName}`)
          )}
        </fieldset>
      );
    }

    return null;
  };

  return (
    <div
      className="dashboard-card dashboard-card--command"
      style={{
        padding: 'var(--theme-space-md, 16px)',
        borderRadius: styles.borderRadius,
        background: styles.cardBackground,
        border: styles.cardBorder,
        boxShadow: styles.cardShadow,
        backdropFilter: styles.backdropFilter,
        color: styles.textPrimary,
        fontFamily: 'inherit',
      }}
    >
      <strong style={{ fontSize: '14px', fontWeight: 600 }}>{item.title ?? item.id}</strong>

      <div style={{ marginTop: 'var(--theme-space-md, 14px)', display: 'flex', flexDirection: 'column', gap: 'var(--theme-space-md, 12px)' }}>
        {fields.map(([name, field]) => renderField(name, field))}

        <button
          type="button"
          className="dashboard-primary-button"
          disabled={disabled}
          onClick={() => onCommand?.(item.command!, formData)}
          style={{
            marginTop: 'var(--theme-space-sm, 8px)',
            padding: 'var(--theme-btn-padding, 10px 16px)',
            borderRadius: styles.borderRadius || 'var(--theme-radius, 8px)',
            border: 'none',
            background: styles.primaryColor,
            color: '#ffffff',
            fontWeight: 600,
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.5 : 1,
            fontFamily: 'inherit',
          }}
        >
          Apply Command
        </button>
      </div>
    </div>
  );
}