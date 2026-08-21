import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CommandFormRenderer } from '../renderers/CommandFormRenderer';

describe('CommandFormRenderer', () => {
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
});