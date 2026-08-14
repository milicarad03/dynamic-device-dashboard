import type { DashboardRendererProps } from '../types/dashboard.types';

export function SwitchRenderer({
  item,
  telemetry,
  onCommand,
  disabled,
}: DashboardRendererProps) {
  const currentValue =
    item.bind !== undefined
      ? Boolean(telemetry[item.bind])
      : false;

  const handleToggle = () => {
    if (
      !onCommand ||
      !item.command ||
      !item.commandField
    ) {
      return;
    }

    onCommand(item.command, {
      [item.commandField]: !currentValue,
    });
  };

  return (
    <div>
      <strong>{item.title ?? item.id}</strong>

      <div>
        Current state:{' '}
        {currentValue ? 'ON' : 'OFF'}
      </div>

      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
      >
        Toggle
      </button>
    </div>
  );
}