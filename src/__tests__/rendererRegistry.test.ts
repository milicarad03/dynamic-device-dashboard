import { describe, it, expect } from 'vitest';
import {
  rendererRegistry,
  registerDashboardRenderer,
  getDashboardRenderer,
} from '../renderers/rendererRegistry';
import { BaseDashboardRenderer } from '../renderers/BaseDashboardRenderer';
import type { DashboardRendererProps } from '../types/dashboard.types';
import React from 'react';

class CustomTestRenderer extends BaseDashboardRenderer {
  readonly type = 'custom-test-component';

  render(_props: DashboardRendererProps) {
    return React.createElement('div', null, 'Custom Render');
  }
}

describe('Renderer Registry & Polymorphism', () => {
  it('should have default renderers registered automatically', () => {
    const valueCardRenderer = getDashboardRenderer('value-card');
    const lineChartRenderer = getDashboardRenderer('line-chart');
    const tableRenderer = getDashboardRenderer('table');
    const switchRenderer = getDashboardRenderer('switch');
    const numericInputRenderer = getDashboardRenderer('numeric-input');
    const commandFormRenderer = getDashboardRenderer('command-form');

    expect(valueCardRenderer).toBeDefined();
    expect(lineChartRenderer).toBeDefined();
    expect(tableRenderer).toBeDefined();
    expect(switchRenderer).toBeDefined();
    expect(numericInputRenderer).toBeDefined();
    expect(commandFormRenderer).toBeDefined();
  });

  it('should allow registering a custom BaseDashboardRenderer strategy', () => {
    const customRenderer = new CustomTestRenderer();
    registerDashboardRenderer('custom-test-component', customRenderer);

    const retrieved = getDashboardRenderer('custom-test-component');
    expect(retrieved).toBe(customRenderer);
    expect(retrieved?.type).toBe('custom-test-component');
  });

  it('should allow registering a functional component as renderer', () => {
    const DummyFunctionalComponent = (_props: DashboardRendererProps) => {
      return React.createElement('span', null, 'Functional Component');
    };

    registerDashboardRenderer('functional-test-component', DummyFunctionalComponent);

    const retrieved = getDashboardRenderer('functional-test-component');
    expect(retrieved).toBeDefined();
    expect(retrieved?.type).toBe('functional-test-component');
    
    const renderedNode = retrieved?.render({
      item: { id: '1', component: 'functional-test-component', title: 'Test' },
    } as any);
    expect(renderedNode).toBeDefined();
  });

  it('should throw an error when registering a null or undefined renderer', () => {
    expect(() => {
      registerDashboardRenderer('invalid-component', null as any);
    }).toThrow('CUSTOM_RENDERER_ERROR');

    expect(() => {
      registerDashboardRenderer('invalid-component', undefined as any);
    }).toThrow('CUSTOM_RENDERER_ERROR');
  });

  it('should throw an error for unsupported renderer types', () => {
    expect(() => {
      registerDashboardRenderer('bad-type-component', 12345 as any);
    }).toThrow('CUSTOM_RENDERER_ERROR');

    expect(() => {
      registerDashboardRenderer('bad-type-component', 'invalid-string-renderer' as any);
    }).toThrow('CUSTOM_RENDERER_ERROR');
  });

  it('should return undefined when requesting a non-existent renderer', () => {
    const nonExistent = getDashboardRenderer('non-existent-type' as any);
    expect(nonExistent).toBeUndefined();
  });
});