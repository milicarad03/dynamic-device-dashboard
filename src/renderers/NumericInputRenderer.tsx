import { useState } from 'react';

import type { DashboardRendererProps } from '../types/dashboard.types';

export function NumericInputRenderer({
  item,
  onCommand,
  disabled,
}: DashboardRendererProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (
      !onCommand ||
      !item.command ||
      !item.commandField
    ) {
      return;
    }

    const numericValue = Number(value);

    if (Number.isNaN(numericValue)) {
      return;
    }

    onCommand(item.command, {
      [item.commandField]: numericValue,
    });
  };

  return (
    <div>
      <strong>{item.title ?? item.id}</strong>

      <div style={{ marginTop: '8px' }}>
        <input
          type="number"
          value={value}
          min={item.min}
          max={item.max}
          step={item.step}
          disabled={disabled}
          onChange={(e) =>
            setValue(e.target.value)
          }
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={disabled}
      >
        Submit
      </button>
    </div>
  );
}