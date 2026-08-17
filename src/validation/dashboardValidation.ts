import type {
  DashboardConfig,
} from '../types/dashboard.types';

export function validateDashboardConfig(
  config: unknown,
): string | null {
  if (
    !config ||
    typeof config !== 'object'
  ) {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const dashboard =
    config as DashboardConfig;

  if (
    !Array.isArray(
      dashboard.sections,
    )
  ) {
    return 'INVALID_DASHBOARD_CONFIG';
  }

  const sectionIds =
    dashboard.sections.map(
      section => section.id,
    );

  const uniqueSectionIds =
    new Set(sectionIds);

  if (
    uniqueSectionIds.size !==
    sectionIds.length
  ) {
    return 'DUPLICATE_SECTION_ID';
  }

  for (const section of dashboard.sections) {

    if (
      !Number.isInteger(
        section.columns,
      ) ||
      section.columns < 1
    ) {
      return 'INVALID_LAYOUT';
    }

  }

  return null;
}