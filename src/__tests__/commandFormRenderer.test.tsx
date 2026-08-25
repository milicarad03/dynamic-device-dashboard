import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CommandFormRenderer } from '../renderers/CommandFormRenderer';

describe('CommandFormRenderer', () => {
  // 1. Tvoj originalni test za enum (ostaje nepromenjen)
  it('generates form from enum schema and submits payload', () => {
    const onCommand = vi.fn();

    render(
      <CommandFormRenderer
        item={{
          id: 'set-state',
          component: 'command-form',
          command: 'SET_STATE',
          title: 'Set State',
        }}
        telemetry={{}}
        onCommand={onCommand}
        schema={{
          commands: {
            SET_STATE: {
              payload: {
                type: 'object',
                properties: {
                  state: {
                    type: 'string',
                    enum: ['ACTIVE', 'IDLE'],
                  },
                },
              },
            },
          },
        }}
      />,
    );

    const select = screen.getByDisplayValue('ACTIVE');

    fireEvent.change(select, {
      target: { value: 'IDLE' },
    });

    fireEvent.click(
      screen.getByText('Apply Command'),
    );

    expect(onCommand).toHaveBeenCalledWith(
      'SET_STATE',
      {
        state: 'IDLE',
      },
    );
  });

  // 2. Novi test koji proverava da li se ispisuje opseg za numerička polja iz šeme
  it('displays numeric range limits when minimum and maximum are provided in schema', () => {
    const onCommand = vi.fn();

    render(
      <CommandFormRenderer
        item={{
          id: 'set-limit',
          component: 'command-form',
          command: 'SET_LIMIT',
          title: 'Set Limit',
        }}
        telemetry={{}}
        onCommand={onCommand}
        schema={{
          commands: {
            SET_LIMIT: {
              payload: {
                type: 'object',
                properties: {
                  limit: {
                    type: 'number',
                    minimum: 10,
                    maximum: 100,
                  },
                },
              },
            },
          },
        }}
      />,
    );

    // Proveravamo da li komponenta ispisuje opseg (10 - 100) koji smo definisali u šemi
    expect(screen.getByText('(10 - 100)')).toBeTruthy();
  });
});