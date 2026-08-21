import { describe, expect, it } from 'vitest';
import { validateDashboardConfig } from '../validation/dashboardValidation';

describe('dashboard validation', () => {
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
});