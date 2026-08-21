import { describe, expect, it } from 'vitest';
import {
  getThemeStyles,
  getThemeCssVariables,
} from '../theme/dashboardTheme';

describe('Theme System', () => {
  it('should return configured theme styles', () => {
    const theme = getThemeStyles('cyberpunk');

    expect(theme.primaryColor).toBe('#ff007f');
    expect(theme.textPrimary).toBe('#00f0ff');
    expect(theme.isDark).toBe(true);
  });

  it('should fallback to dark theme for unknown theme', () => {
    const unknownTheme = getThemeStyles('unknown-theme');
    const darkTheme = getThemeStyles('dark');

    expect(unknownTheme).toEqual(darkTheme);
  });

  it('should generate css variables from theme', () => {
    const vars =
      getThemeCssVariables('dark') as Record<string, any>;

    expect(vars).toHaveProperty('--theme-bg');
    expect(vars).toHaveProperty('--theme-card-bg');
    expect(vars).toHaveProperty('--theme-primary');
    expect(vars).toHaveProperty('--theme-radius');
  });

  it('should generate different variables for different themes', () => {
    const darkVars =
      getThemeCssVariables('dark') as Record<string, any>;

    const lightVars =
      getThemeCssVariables('light') as Record<string, any>;

    expect(
      darkVars['--theme-bg']
    ).not.toBe(
      lightVars['--theme-bg']
    );
  });
});