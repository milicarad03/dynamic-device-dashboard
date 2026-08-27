import { Profiler, type ProfilerOnRenderCallback } from 'react';
import { cleanup, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DynamicDeviceDashboard } from '../components/DynamicDeviceDashboard';
import {
  LARGE_DASHBOARD_BINDINGS,
  LARGE_DASHBOARD_CONFIG,
  LARGE_DASHBOARD_HISTORY,
  LARGE_DASHBOARD_SCHEMA,
  LARGE_DASHBOARD_TELEMETRY,
} from '../__tests__/fixtures/largeDashboard.fixture';

const WARMUP_ITERATIONS = 5;
const MEASUREMENT_ITERATIONS = 30;

type Statistics = {
  samples: number;
  minimumMs: number;
  maximumMs: number;
  averageMs: number;
  medianMs: number;
  p95Ms: number;
};

const round = (value: number) => Number(value.toFixed(4));

const calculateStatistics = (durations: number[]): Statistics => {
  const sorted = [...durations].sort((left, right) => left - right);
  const total = sorted.reduce((sum, value) => sum + value, 0);
  const middle = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0
      ? (sorted[middle - 1] + sorted[middle]) / 2
      : sorted[middle];
  const p95Index = Math.max(0, Math.ceil(sorted.length * 0.95) - 1);

  return {
    samples: sorted.length,
    minimumMs: round(sorted[0]),
    maximumMs: round(sorted[sorted.length - 1]),
    averageMs: round(total / sorted.length),
    medianMs: round(median),
    p95Ms: round(sorted[p95Index]),
  };
};

const dashboard = (onRender: ProfilerOnRenderCallback, telemetry: Record<string, unknown>) => (
  <Profiler id="large-device-dashboard" onRender={onRender}>
    <DynamicDeviceDashboard
      deviceId="performance-device"
      config={LARGE_DASHBOARD_CONFIG}
      telemetry={telemetry}
      history={LARGE_DASHBOARD_HISTORY}
      availableBindings={LARGE_DASHBOARD_BINDINGS}
      schema={LARGE_DASHBOARD_SCHEMA}
      onCommand={() => undefined}
    />
  </Profiler>
);

const measureInitialRender = (): number => {
  let duration: number | undefined;
  const onRender: ProfilerOnRenderCallback = (
    _id,
    phase,
    actualDuration,
  ) => {
    if (phase === 'mount' && duration === undefined) {
      duration = actualDuration;
    }
  };

  render(dashboard(onRender, LARGE_DASHBOARD_TELEMETRY));
  cleanup();

  if (duration === undefined || !Number.isFinite(duration)) {
    throw new Error('React Profiler did not record the initial dashboard render.');
  }

  return duration;
};

const measureTelemetryRefresh = (sampleIndex: number): number => {
  let captureUpdate = false;
  let duration: number | undefined;
  const onRender: ProfilerOnRenderCallback = (
    _id,
    phase,
    actualDuration,
  ) => {
    if (captureUpdate && phase !== 'mount' && duration === undefined) {
      duration = actualDuration;
    }
  };
  const view = render(dashboard(onRender, LARGE_DASHBOARD_TELEMETRY));
  const updatedTelemetry = {
    ...LARGE_DASHBOARD_TELEMETRY,
    temperature: LARGE_DASHBOARD_TELEMETRY.temperature + sampleIndex + 1,
    packetCount: LARGE_DASHBOARD_TELEMETRY.packetCount + sampleIndex + 1,
  };

  captureUpdate = true;
  view.rerender(dashboard(onRender, updatedTelemetry));
  cleanup();

  if (duration === undefined || !Number.isFinite(duration)) {
    throw new Error('React Profiler did not record the telemetry refresh.');
  }

  return duration;
};

describe('large dashboard performance measurements', () => {
  it('measures initial generation and telemetry refresh separately', () => {
    for (let index = 0; index < WARMUP_ITERATIONS; index += 1) {
      measureInitialRender();
      measureTelemetryRefresh(index);
    }

    const initialRenderDurations = Array.from(
      { length: MEASUREMENT_ITERATIONS },
      () => measureInitialRender(),
    );
    const telemetryRefreshDurations = Array.from(
      { length: MEASUREMENT_ITERATIONS },
      (_, index) => measureTelemetryRefresh(index),
    );
    const report = {
      generatedAt: new Date().toISOString(),
      measurement: 'React Profiler actualDuration',
      dashboardComponents: 20,
      warmupIterations: WARMUP_ITERATIONS,
      initialDashboardGeneration: calculateStatistics(
        initialRenderDurations,
      ),
      telemetryRefresh: calculateStatistics(telemetryRefreshDurations),
    };

    expect(report.initialDashboardGeneration.samples).toBe(
      MEASUREMENT_ITERATIONS,
    );
    expect(report.telemetryRefresh.samples).toBe(MEASUREMENT_ITERATIONS);
    expect(report.initialDashboardGeneration.minimumMs).toBeGreaterThanOrEqual(0);
    expect(report.telemetryRefresh.minimumMs).toBeGreaterThanOrEqual(0);

    console.info(
      `DASHBOARD_PERFORMANCE_RESULT=${JSON.stringify(report)}`,
    );
  });
});
