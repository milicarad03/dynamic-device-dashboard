import type { ReactNode } from 'react';
import type { DashboardItem, DashboardRendererProps } from '../types/dashboard.types';

export abstract class BaseDashboardRenderer {
  abstract readonly type: string;

  validate(item: DashboardItem): string | null {
    if (!item) return 'Dashboard item is required';
    return null;
  }

  abstract render(props: DashboardRendererProps): ReactNode;
}