import type { DashboardConfig } from '../types/dashboard.types';

export interface DashboardValidationContext {
  schema?: Record<string, any>;
  availableBindings?: readonly string[];
}

function isRecord(value: unknown): value is Record<string, any> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function hasOwn(value: Record<string, any>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(value, key);
}

export function validateDashboardConfig(
  config: unknown,
  context: DashboardValidationContext = {},
): string | null {
  if (!isRecord(config)) {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const dashboard = config as DashboardConfig;

  if (!Array.isArray(dashboard.sections) || dashboard.sections.length === 0) {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const sectionIds = new Set<string>();
  const itemIds = new Set<string>();
  const availableBindings = context.availableBindings
    ? new Set(context.availableBindings)
    : null;
  const shouldValidateCommands = context.schema !== undefined;
  const commands = isRecord(context.schema?.commands)
    ? context.schema.commands
    : {};
  const bindRequiredComponents = new Set([
    'value-card',
    'line-chart',
    'table',
  ]);
  const commandRequiredComponents = new Set([
    'switch',
    'numeric-input',
    'command-form',
  ]);
  const commandFieldRequiredComponents = new Set([
    'switch',
    'numeric-input',
  ]);

  for (const section of dashboard.sections) {
    if (!isRecord(section)) {
      return 'INVALID_DASHBOARD_SECTION';
    }

    const sectionId =
      typeof section.id === 'string' ? section.id.trim() : '';

    if (!sectionId) {
      return 'INVALID_SECTION_ID';
    }

    if (sectionIds.has(sectionId)) {
      return 'DUPLICATE_SECTION_ID';
    }
    sectionIds.add(sectionId);

    if (!Number.isInteger(section.columns) || section.columns < 1) {
      return 'INVALID_LAYOUT';
    }

    if (!Array.isArray(section.items)) {
      return 'INVALID_SECTION_ITEMS';
    }

    for (const item of section.items) {
      if (!isRecord(item)) {
        return 'INVALID_DASHBOARD_ITEM';
      }

      const itemId = typeof item.id === 'string' ? item.id.trim() : '';

      if (!itemId) {
        return 'INVALID_ITEM_ID';
      }

      if (itemIds.has(itemId)) {
        return 'DUPLICATE_ITEM_ID';
      }
      itemIds.add(itemId);

      const component =
        typeof item.component === 'string' ? item.component.trim() : '';

      if (!component) {
        return 'INVALID_ITEM_COMPONENT';
      }

      if (
        item.colSpan !== undefined &&
        (!Number.isInteger(item.colSpan) ||
          item.colSpan < 1 ||
          item.colSpan > section.columns)
      ) {
        return 'INVALID_COL_SPAN';
      }

      const bind = typeof item.bind === 'string' ? item.bind.trim() : '';

      if (bindRequiredComponents.has(component) && !bind) {
        return 'MISSING_ITEM_BIND';
      }

      if (item.bind !== undefined && !bind) {
        return 'INVALID_ITEM_BIND';
      }

      if (bind && availableBindings && !availableBindings.has(bind)) {
        return 'UNKNOWN_ITEM_BIND';
      }

      if (item.visibleWhen !== undefined) {
        if (!isRecord(item.visibleWhen)) {
          return 'INVALID_VISIBILITY_CONDITION';
        }

        const visibilityBind =
          typeof item.visibleWhen.bind === 'string'
            ? item.visibleWhen.bind.trim()
            : '';

        if (!visibilityBind || !hasOwn(item.visibleWhen, 'equals')) {
          return 'INVALID_VISIBILITY_CONDITION';
        }

        if (
          availableBindings &&
          !availableBindings.has(visibilityBind)
        ) {
          return 'UNKNOWN_VISIBILITY_BIND';
        }
      }

      const command =
        typeof item.command === 'string' ? item.command.trim() : '';

      if (commandRequiredComponents.has(component) && !command) {
        return 'MISSING_ITEM_COMMAND';
      }

      if (item.command !== undefined && !command) {
        return 'INVALID_ITEM_COMMAND';
      }

      if (
        command &&
        shouldValidateCommands &&
        !isRecord(commands[command])
      ) {
        return 'UNKNOWN_ITEM_COMMAND';
      }

      const commandField =
        typeof item.commandField === 'string'
          ? item.commandField.trim()
          : '';

      if (commandFieldRequiredComponents.has(component) && !commandField) {
        return 'MISSING_COMMAND_FIELD';
      }

      if (item.commandField !== undefined && !commandField) {
        return 'INVALID_COMMAND_FIELD';
      }

      if (commandField && shouldValidateCommands) {
        const payloadProperties = commands[command]?.payload?.properties;

        if (
          !command ||
          !isRecord(payloadProperties) ||
          !hasOwn(payloadProperties, commandField)
        ) {
          return 'UNKNOWN_COMMAND_FIELD';
        }
      }

      for (const property of ['min', 'max', 'step'] as const) {
        const value = item[property];

        if (
          value !== undefined &&
          (typeof value !== 'number' || !Number.isFinite(value))
        ) {
          return 'INVALID_NUMERIC_CONSTRAINT';
        }
      }

      if (typeof item.step === 'number' && item.step <= 0) {
        return 'INVALID_NUMERIC_CONSTRAINT';
      }

      if (
        typeof item.min === 'number' &&
        typeof item.max === 'number' &&
        item.min > item.max
      ) {
        return 'INVALID_NUMERIC_RANGE';
      }
    }
  }

  return null;
}