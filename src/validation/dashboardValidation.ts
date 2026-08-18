import type { DashboardConfig } from '../types/dashboard.types';

export function validateDashboardConfig(config: unknown): string | null {
  if (!config || typeof config !== 'object') {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const dashboard = config as DashboardConfig;

  if (!Array.isArray(dashboard.sections)) {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const sectionIds = dashboard.sections.map((section) => section.id);
  const uniqueSectionIds = new Set(sectionIds);

  if (uniqueSectionIds.size !== sectionIds.length) {
    return 'DUPLICATE_SECTION_ID';
  }

  // Set za praćenje svih item ID-eva kroz ceo dashboard radi unikatnosti
  const itemIds = new Set<string>();

  for (const section of dashboard.sections) {
    if (!Number.isInteger(section.columns) || section.columns < 1) {
      return 'INVALID_LAYOUT';
    }

    if (!Array.isArray(section.items)) {
      return 'INVALID_SECTION_ITEMS';
    }

    for (const item of section.items) {
      if (!item.id || typeof item.id !== 'string') {
        return 'INVALID_ITEM_ID';
      }

      if (itemIds.has(item.id)) {
        return 'DUPLICATE_ITEM_ID';
      }
      itemIds.add(item.id);

      // Ako je colSpan definisan, mora biti pozitivan ceo broj i ne veći od broja kolona sekcije
      if (
        item.colSpan !== undefined &&
        (!Number.isInteger(item.colSpan) ||
          item.colSpan < 1 ||
          item.colSpan > section.columns)
      ) {
        return 'INVALID_COL_SPAN';
      }
    }
  }

  return null;
}