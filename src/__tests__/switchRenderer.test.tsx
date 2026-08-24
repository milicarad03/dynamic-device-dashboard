import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { SwitchRenderer } from '../renderers/SwitchRenderer';
import type { DashboardItem } from '../types/dashboard.types';

const item: DashboardItem = {
  id: 'pump-switch',
  component: 'switch',
  bind: 'pumpEnabled',
  title: 'Pump Enabled',
  command: 'SET_PUMP_STATE',
  commandField: 'enabled',
};

afterEach(cleanup);

describe('SwitchRenderer', () => {
  it('renders false as inactive and sends true when toggled', () => {
    const onCommand = vi.fn();

    render(
      <SwitchRenderer
        item={item}
        telemetry={{ pumpEnabled: false }}
        onCommand={onCommand}
      />,
    );

    expect(screen.getByText('INACTIVE')).toBeDefined();
    fireEvent.click(screen.getByRole('button'));

    expect(onCommand).toHaveBeenCalledWith(
      'SET_PUMP_STATE',
      { enabled: true },
    );
  });

  it('renders true as active and sends false when toggled', () => {
    const onCommand = vi.fn();

    render(
      <SwitchRenderer
        item={item}
        telemetry={{ pumpEnabled: true }}
        onCommand={onCommand}
      />,
    );

    expect(screen.getByText('ACTIVE')).toBeDefined();
    fireEvent.click(screen.getByRole('button'));

    expect(onCommand).toHaveBeenCalledWith(
      'SET_PUMP_STATE',
      { enabled: false },
    );
  });

  it('uses custom on and off command values', () => {
    const onCommand = vi.fn();
    const customItem: DashboardItem = {
      ...item,
      onValue: 'RUNNING',
      offValue: 'STOPPED',
    };

    render(
      <SwitchRenderer
        item={customItem}
        telemetry={{ pumpEnabled: 'RUNNING' }}
        onCommand={onCommand}
      />,
    );

    fireEvent.click(screen.getByRole('button'));

    expect(onCommand).toHaveBeenCalledWith(
      'SET_PUMP_STATE',
      { enabled: 'STOPPED' },
    );
  });

  it('does not allow interaction while disabled', () => {
    const onCommand = vi.fn();

    render(
      <SwitchRenderer
        item={item}
        telemetry={{ pumpEnabled: false }}
        onCommand={onCommand}
        disabled
      />,
    );

    const button = screen.getByRole('button');
    expect((button as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(button);
    expect(onCommand).not.toHaveBeenCalled();
  });
});