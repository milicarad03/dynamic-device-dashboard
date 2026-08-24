import { describe, expect, it } from 'vitest';
import { validateDashboardConfig } from '../validation/dashboardValidation';

describe('dashboard validation', () => {
  const validationContext = {
    availableBindings: ['temperature', 'enabled'],
    schema: {
      commands: {
        SET_TEMPERATURE: {
          payload: {
            type: 'object',
            properties: {
              target: { type: 'number' },
            },
          },
        },
      },
    },
  };

  it('accepts valid layout', () => {
    const config = {
      sections: [
        {
          id: 'overview',
          columns: 4,
          items: [
            {
              id: 'temperature',
              component: 'value-card',
              bind: 'temperature',
              colSpan: 2,
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(config)).toBeNull();
  });

  it('rejects duplicate section ids', () => {
    const config = {
      sections: [
        { id: 'same', columns: 2, items: [] },
        { id: 'same', columns: 2, items: [] },
      ],
    };

    expect(
      validateDashboardConfig(config),
    ).toBe('DUPLICATE_SECTION_ID');
  });

  it('rejects invalid column count', () => {
    const config = {
      sections: [
        {
          id: 'overview',
          columns: 0,
          items: [],
        },
      ],
    };

    expect(
      validateDashboardConfig(config),
    ).toBe('INVALID_LAYOUT');
  });

  it('rejects invalid colSpan', () => {
    const config = {
      sections: [
        {
          id: 'overview',
          columns: 2,
          items: [
            {
              id: 'card',
              component: 'value-card',
              bind: 'temperature',
              colSpan: 3,
            },
          ],
        },
      ],
    };

    expect(
      validateDashboardConfig(config),
    ).toBe('INVALID_COL_SPAN');
  });

  it('rejects missing and unknown telemetry bindings', () => {
    const missingBind = {
      sections: [
        {
          id: 'overview',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'value-card',
            },
          ],
        },
      ],
    };
    const unknownBind = {
      sections: [
        {
          id: 'overview',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'value-card',
              bind: 'missing',
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(missingBind, validationContext)).toBe(
      'MISSING_ITEM_BIND',
    );
    expect(validateDashboardConfig(unknownBind, validationContext)).toBe(
      'UNKNOWN_ITEM_BIND',
    );
  });

  it('validates visibility conditions against available bindings', () => {
    const config = {
      sections: [
        {
          id: 'overview',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'value-card',
              bind: 'temperature',
              visibleWhen: {
                bind: 'missing',
                equals: false,
              },
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(config, validationContext)).toBe(
      'UNKNOWN_VISIBILITY_BIND',
    );
  });

  it('validates commands and command payload fields', () => {
    const unknownCommand = {
      sections: [
        {
          id: 'controls',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'numeric-input',
              command: 'UNKNOWN',
              commandField: 'target',
            },
          ],
        },
      ],
    };
    const unknownField = {
      sections: [
        {
          id: 'controls',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'numeric-input',
              command: 'SET_TEMPERATURE',
              commandField: 'missing',
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(unknownCommand, validationContext)).toBe(
      'UNKNOWN_ITEM_COMMAND',
    );
    expect(validateDashboardConfig(unknownField, validationContext)).toBe(
      'UNKNOWN_COMMAND_FIELD',
    );
  });

  it('rejects invalid numeric ranges and step values', () => {
    const invalidRange = {
      sections: [
        {
          id: 'controls',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'numeric-input',
              command: 'SET_TEMPERATURE',
              commandField: 'target',
              min: 10,
              max: 5,
            },
          ],
        },
      ],
    };
    const invalidStep = {
      sections: [
        {
          id: 'controls',
          columns: 1,
          items: [
            {
              id: 'temperature',
              component: 'numeric-input',
              command: 'SET_TEMPERATURE',
              commandField: 'target',
              step: 0,
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(invalidRange, validationContext)).toBe(
      'INVALID_NUMERIC_RANGE',
    );
    expect(validateDashboardConfig(invalidStep, validationContext)).toBe(
      'INVALID_NUMERIC_CONSTRAINT',
    );
  });

  it('accepts a custom renderer with valid declared dependencies', () => {
    const config = {
      sections: [
        {
          id: 'overview',
          columns: 1,
          items: [
            {
              id: 'custom-gauge',
              component: 'oil-gauge',
              bind: 'temperature',
            },
          ],
        },
      ],
    };

    expect(validateDashboardConfig(config, validationContext)).toBeNull();
  });
});
