import { describe, it, expect } from 'vitest';
import { getThemeStyles, getThemeCssVariables, themes } from '../theme/dashboardTheme';

describe('Dashboard Theme System', () => {
  it('should return correct styles for supported themes', () => {
    const darkStyles = getThemeStyles('dark');
    expect(darkStyles.isDark).toBe(true);
    expect(darkStyles.primaryColor).toBe('#3b82f6');

    const lightStyles = getThemeStyles('light');
    expect(lightStyles.isDark).toBe(false);
    expect(lightStyles.primaryColor).toBe('#2563eb');
  });

  it('should fallback to dark theme for unknown theme modes', () => {
    const unknownStyles = getThemeStyles('non-existent-theme');
    expect(unknownStyles).toEqual(themes.dark);
  });

  it('should generate valid CSS variables object for a given theme', () => {
    const cssVars = getThemeCssVariables('nord') as Record<string, string>;
    expect(cssVars).toBeDefined();
    expect(cssVars['--theme-bg']).toBe('#2e3440');
    expect(cssVars['--theme-primary']).toBe('#88c0d0');
  });
});