import type { DashboardConfig } from '../../types/dashboard.types';

export const LARGE_DASHBOARD_CONFIG = {
  sections: [
    {
      id: 'overview',
      title: 'System Overview',
      columns: 4,
      items: [
        {
          id: 'ambient-temperature',
          component: 'value-card',
          bind: 'temperature',
          title: 'Ambient Temperature',
          unit: 'C',
          colSpan: 1,
        },
        {
          id: 'humidity',
          component: 'value-card',
          bind: 'humidity',
          title: 'Relative Humidity',
          unit: '%',
          colSpan: 1,
        },
        {
          id: 'pressure',
          component: 'value-card',
          bind: 'pressure',
          title: 'System Pressure',
          unit: 'bar',
          colSpan: 1,
        },
        {
          id: 'signal-strength',
          component: 'value-card',
          bind: 'signalStrength',
          title: 'Signal Strength',
          unit: 'dBm',
          colSpan: 1,
        },
        {
          id: 'current-draw',
          component: 'value-card',
          bind: 'current',
          title: 'Current Draw',
          unit: 'A',
          colSpan: 2,
        },
        {
          id: 'supply-voltage',
          component: 'value-card',
          bind: 'voltage',
          title: 'Supply Voltage',
          unit: 'V',
          colSpan: 2,
        },
        {
          id: 'power-draw',
          component: 'value-card',
          bind: 'power',
          title: 'Power Draw',
          unit: 'kW',
          colSpan: 2,
        },
        {
          id: 'energy-total',
          component: 'value-card',
          bind: 'energy',
          title: 'Accumulated Energy',
          unit: 'kWh',
          colSpan: 2,
        },
      ],
    },
    {
      id: 'operations',
      title: 'Operating Controls',
      columns: 6,
      items: [
        {
          id: 'pump-control',
          component: 'switch',
          bind: 'pumpEnabled',
          title: 'Pump Control',
          command: 'SET_PUMP_STATE',
          commandField: 'enabled',
          colSpan: 2,
        },
        {
          id: 'fan-control',
          component: 'switch',
          bind: 'fanEnabled',
          title: 'Cooling Fan',
          command: 'SET_FAN_STATE',
          commandField: 'enabled',
          colSpan: 2,
        },
        {
          id: 'remote-control',
          component: 'switch',
          bind: 'remoteEnabled',
          title: 'Remote Control',
          command: 'SET_REMOTE_STATE',
          commandField: 'enabled',
          colSpan: 2,
        },
        {
          id: 'target-flow',
          component: 'numeric-input',
          bind: 'targetFlow',
          title: 'Target Flow',
          command: 'SET_FLOW_TARGET',
          commandField: 'target',
          min: 0,
          max: 500,
          step: 5,
          unit: 'L/min',
          colSpan: 3,
        },
        {
          id: 'alarm-threshold',
          component: 'numeric-input',
          bind: 'alarmThreshold',
          title: 'Alarm Threshold',
          command: 'SET_ALARM_THRESHOLD',
          commandField: 'threshold',
          min: 20,
          max: 120,
          step: 1,
          unit: 'C',
          colSpan: 3,
        },
      ],
    },
    {
      id: 'analytics',
      title: 'Telemetry Analytics',
      columns: 6,
      items: [
        {
          id: 'flow-trend',
          component: 'line-chart',
          bind: 'flowRate',
          title: 'Flow Rate Trend',
          unit: 'L/min',
          colSpan: 3,
        },
        {
          id: 'flow-table',
          component: 'table',
          bind: 'flowRate',
          title: 'Flow Rate Samples',
          unit: 'L/min',
          colSpan: 3,
        },
        {
          id: 'temperature-trend',
          component: 'line-chart',
          bind: 'motorTemperature',
          title: 'Motor Temperature Trend',
          unit: 'C',
          colSpan: 4,
        },
        {
          id: 'temperature-table',
          component: 'table',
          bind: 'motorTemperature',
          title: 'Motor Temperature Samples',
          unit: 'C',
          colSpan: 2,
        },
      ],
    },
    {
      id: 'diagnostics',
      title: 'Device Diagnostics',
      columns: 4,
      items: [
        {
          id: 'firmware-version',
          component: 'value-card',
          bind: 'firmware',
          title: 'Firmware Version',
          colSpan: 1,
        },
        {
          id: 'uptime',
          component: 'value-card',
          bind: 'uptime',
          title: 'Device Uptime',
          unit: 's',
          colSpan: 1,
        },
        {
          id: 'packet-count',
          component: 'value-card',
          bind: 'packetCount',
          title: 'Packet Count',
          colSpan: 1,
        },
      ],
    },
  ],
} satisfies DashboardConfig;

export const LARGE_DASHBOARD_BINDINGS = [
  'temperature',
  'humidity',
  'pressure',
  'signalStrength',
  'current',
  'voltage',
  'power',
  'energy',
  'pumpEnabled',
  'fanEnabled',
  'remoteEnabled',
  'targetFlow',
  'alarmThreshold',
  'flowRate',
  'motorTemperature',
  'firmware',
  'uptime',
  'packetCount',
] as const;

export const LARGE_DASHBOARD_SCHEMA = {
  commands: {
    SET_PUMP_STATE: {
      payload: {
        type: 'object',
        properties: { enabled: { type: 'boolean' } },
      },
    },
    SET_FAN_STATE: {
      payload: {
        type: 'object',
        properties: { enabled: { type: 'boolean' } },
      },
    },
    SET_REMOTE_STATE: {
      payload: {
        type: 'object',
        properties: { enabled: { type: 'boolean' } },
      },
    },
    SET_FLOW_TARGET: {
      payload: {
        type: 'object',
        properties: { target: { type: 'number' } },
      },
    },
    SET_ALARM_THRESHOLD: {
      payload: {
        type: 'object',
        properties: { threshold: { type: 'number' } },
      },
    },
  },
};

export const LARGE_DASHBOARD_TELEMETRY = {
  temperature: 23.4,
  humidity: 48,
  pressure: 3.2,
  signalStrength: -61,
  current: 4.8,
  voltage: 230,
  power: 1.1,
  energy: 148.7,
  pumpEnabled: true,
  fanEnabled: false,
  remoteEnabled: true,
  targetFlow: 180,
  alarmThreshold: 85,
  flowRate: [
    [172, '2026-08-25T10:00:00.000Z'],
    [179, '2026-08-25T10:01:00.000Z'],
  ],
  motorTemperature: [
    [63, '2026-08-25T10:00:00.000Z'],
    [65, '2026-08-25T10:01:00.000Z'],
  ],
  firmware: '1.8.2',
  uptime: 86400,
  packetCount: 12540,
};

export const LARGE_DASHBOARD_HISTORY = {
  flowRate: LARGE_DASHBOARD_TELEMETRY.flowRate,
  motorTemperature: LARGE_DASHBOARD_TELEMETRY.motorTemperature,
};

