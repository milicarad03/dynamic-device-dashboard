import React from 'react';
import { BaseDashboardRenderer } from './BaseDashboardRenderer';
import type { DashboardItem, DashboardRendererProps } from '../types/dashboard.types';
import { MetricRenderer } from './MetricRenderer';
import { LineChartRenderer } from './LineChartRenderer';
import { TableRenderer } from './TableRenderer';
import { SwitchRenderer } from './SwitchRenderer';
import { NumericInputRenderer } from './NumericInputRenderer';
import { CommandFormRenderer } from './CommandFormRenderer';

export class ValueCardRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'value-card';

  override validate(item: DashboardItem): string | null {
    const baseErr = super.validate(item);
    if (baseErr) return baseErr;
    if (!item.bind) return 'Missing required "bind" property for value-card';
    return null;
  }

  render(props: DashboardRendererProps) {
    return React.createElement(MetricRenderer, props);
  }
}

export class LineChartRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'line-chart';

  override validate(item: DashboardItem): string | null {
    const baseErr = super.validate(item);
    if (baseErr) return baseErr;
    if (!item.bind) return 'Missing required "bind" property for line-chart';
    return null;
  }

  render(props: DashboardRendererProps) {
    return React.createElement(LineChartRenderer, props);
  }
}

export class TableRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'table';

  override validate(item: DashboardItem): string | null {
    const baseErr = super.validate(item);
    if (baseErr) return baseErr;
    if (!item.bind) return 'Missing required "bind" property for table';
    return null;
  }

  render(props: DashboardRendererProps) {
    return React.createElement(TableRenderer, props);
  }
}

export class SwitchRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'switch';

  override validate(item: DashboardItem): string | null {
  const baseErr = super.validate(item);
  if (baseErr) {
    return baseErr;
  }
  if (!item.command) {
    return 'Missing required "command" property for switch';
  }
  if (!item.commandField) {
    return 'Missing required "commandField" property for switch';
  }
  return null;
}

  render(props: DashboardRendererProps) {
    return React.createElement(SwitchRenderer, props);
  }
}

export class NumericInputRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'numeric-input';

  override validate( item: DashboardItem): string | null {
  const baseErr = super.validate(item);
  if (baseErr) {
    return baseErr;
  }
  if (!item.command) {
    return 'Missing required "command" property for numeric-input';
  }
  if (!item.commandField) {
    return 'Missing required "commandField" property for numeric-input';
  }
  return null;
}

  render(props: DashboardRendererProps) {
    return React.createElement(NumericInputRenderer, props);
  }
}

export class CommandFormRendererStrategy extends BaseDashboardRenderer {
  readonly type = 'command-form';

  override validate(item: DashboardItem): string | null {
    const baseErr = super.validate(item);
    if (baseErr) return baseErr;
    if (!item.command) return 'Missing required "command" property for command-form';
    return null;
  }

  render(props: DashboardRendererProps) {
    return React.createElement(CommandFormRenderer, props);
  }
}