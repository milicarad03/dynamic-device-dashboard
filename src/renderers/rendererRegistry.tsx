import React, { ComponentType } from 'react';
import type { DashboardComponentType, DashboardRendererProps } from '../types/dashboard.types';
import { BaseDashboardRenderer } from './BaseDashboardRenderer';
import {
  ValueCardRendererStrategy,
  LineChartRendererStrategy,
  TableRendererStrategy,
  SwitchRendererStrategy,
  NumericInputRendererStrategy,
  CommandFormRendererStrategy,
} from './builtInRenderers';

class FunctionalComponentRendererWrapper extends BaseDashboardRenderer {
  readonly type: string;
  private Component: ComponentType<DashboardRendererProps>;

  constructor(type: string, Component: ComponentType<DashboardRendererProps>) {
    super();
    this.type = type;
    this.Component = Component;
  }

  render(props: DashboardRendererProps) {
    return React.createElement(this.Component, props);
  }
}

const rendererRegistry = new Map<DashboardComponentType, BaseDashboardRenderer>();

function registerDefaults() {
  const defaults: BaseDashboardRenderer[] = [
    new ValueCardRendererStrategy(),
    new LineChartRendererStrategy(),
    new TableRendererStrategy(),
    new SwitchRendererStrategy(),
    new NumericInputRendererStrategy(),
    new CommandFormRendererStrategy(),
  ];

  defaults.forEach((strategy) => {
    rendererRegistry.set(strategy.type, strategy);
  });
}

registerDefaults();

export function registerDashboardRenderer(
  component: DashboardComponentType,
  renderer: BaseDashboardRenderer | ComponentType<DashboardRendererProps>,
): void {
  rendererRegistry.set(
    component,
    createDashboardRenderer(component, renderer),
  );
}

export function createDashboardRenderer(
  component: DashboardComponentType,
  renderer: BaseDashboardRenderer | ComponentType<DashboardRendererProps>,
): BaseDashboardRenderer {
  if (!renderer) {
    throw new Error(`CUSTOM_RENDERER_ERROR: Renderer for "${component}" cannot be null or undefined.`);
  }

  if (renderer instanceof BaseDashboardRenderer) {
    if (typeof renderer.render !== 'function') {
      throw new Error(`CUSTOM_RENDERER_ERROR: Strategy for "${component}" must implement a render() method.`);
    }
    if (typeof renderer.validate !== 'function') {
      throw new Error(`CUSTOM_RENDERER_ERROR: Strategy for "${component}" must implement a validate() method.`);
    }
    return renderer;
  } else if (typeof renderer === 'function' || typeof renderer === 'object') {
    return new FunctionalComponentRendererWrapper(component, renderer);
  } else {
    throw new Error(`CUSTOM_RENDERER_ERROR: Invalid renderer provided for "${component}".`);
  }
}

export function getDashboardRenderer(
  component: DashboardComponentType,
): BaseDashboardRenderer | undefined {
  return rendererRegistry.get(component);
}

export { rendererRegistry };
