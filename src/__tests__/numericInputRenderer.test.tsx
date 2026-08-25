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
import { NumericInputRenderer } from '../renderers/NumericInputRenderer';
import type { DashboardItem } from '../types/dashboard.types';

const item: DashboardItem = {
  id: 'target-flow',
  component: 'numeric-input',
  title: 'Target Flow',
  command: 'SET_FLOW_TARGET',
  commandField: 'target',
  min: 0,
  max: 500,
  step: 5,
};

afterEach(cleanup);

describe('NumericInputRenderer', () => {
  it('submits zero as a valid numeric value', () => {
    const onCommand = vi.fn();

    render(
      <NumericInputRenderer
        item={item}
        telemetry={{}}
        onCommand={onCommand}
      />,
    );

    fireEvent.change(screen.getByRole('spinbutton'), {
      target: { value: '0' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));

    expect(onCommand).toHaveBeenCalledOnce();
    expect(onCommand).toHaveBeenCalledWith(
      'SET_FLOW_TARGET',
      { target: 0 },
    );
  });

  it.each(['-1', '501'])(
    'does not submit a value outside the configured range: %s',
    (value) => {
      const onCommand = vi.fn();

      render(
        <NumericInputRenderer
          item={item}
          telemetry={{}}
          onCommand={onCommand}
        />,
      );

      const input = screen.getByRole('spinbutton');
      const sendButton = screen.getByRole('button', { name: 'Send' }) as HTMLButtonElement;

      fireEvent.change(input, {
        target: { value },
      });

      // 1. Proveravamo da li tekst greške postoji na ekranu (getByText automatski baca grešku ako element ne postoji)
      expect(screen.getByText(/Value is out of range/i)).toBeTruthy();

      // 2. Proveravamo da li je dugme onemogućeno preko nativnog DOM svojstva (.disabled)
      expect(sendButton.disabled).toBe(true);

      // 3. Pokušaj klika ne sme da izvrši komandu
      fireEvent.click(sendButton);
      expect(onCommand).not.toHaveBeenCalled();
    },
  );

  it('disables both controls when commands are disabled', () => {
    const onCommand = vi.fn();

    render(
      <NumericInputRenderer
        item={item}
        telemetry={{}}
        onCommand={onCommand}
        disabled
      />,
    );

    expect(
      (screen.getByRole('spinbutton') as HTMLInputElement)
        .disabled,
    ).toBe(true);
    expect(
      (
        screen.getByRole('button', {
          name: 'Send',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });
});