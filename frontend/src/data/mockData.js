export const generateMockData = (selectedParams, interval) => {
  const dataPoints = 300;
  const now = new Date('2025-11-27T00:00:00Z');
  const intervalMs = {
    '1m': 60 * 1000,
    '5m': 5 * 60 * 1000,
    '10m': 10 * 60 * 1000,
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
  }[interval] || 10 * 60 * 1000;

  const times = Array.from({ length: dataPoints }, (_, i) => {
    return new Date(now.getTime() + i * intervalMs).toISOString();
  });

  const generateValues = (paramId, count) => {
    const configs = {
      batt_soc: { base: 75, range: 15, trend: -0.02 },
      batt_volt: { base: 52, range: 2, trend: 0 },
      batt_current: { base: 25, range: 10, trend: 0.01 },
      batt_power: { base: 12, range: 5, trend: -0.01 },
      batt_temp: { base: 28, range: 4, trend: 0.005 },
      grid_volt: { base: 230, range: 5, trend: 0 },
      grid_freq: { base: 50, range: 0.3, trend: 0 },
      grid_power: { base: 15, range: 8, trend: 0.02 },
      grid_current: { base: 30, range: 12, trend: 0 },
      genset_power: { base: 8, range: 4, trend: 0 },
      genset_volt: { base: 240, range: 6, trend: 0 },
      genset_freq: { base: 50.2, range: 0.5, trend: 0 },
      genset_fuel: { base: 80, range: 10, trend: -0.03 },
      solar_power: { base: 10, range: 8, trend: 0 },
      solar_volt: { base: 45, range: 3, trend: 0 },
      solar_current: { base: 20, range: 8, trend: 0 },
      solar_irr: { base: 600, range: 200, trend: 0 },
      solar_temp: { base: 35, range: 10, trend: 0.01 },
      weather_temp: { base: 22, range: 5, trend: 0.005 },
      weather_humid: { base: 65, range: 10, trend: 0 },
      weather_wind: { base: 3, range: 2, trend: 0 },
      weather_press: { base: 1013, range: 5, trend: 0 },
      dtwin_pred: { base: 14, range: 6, trend: 0.01 },
      dtwin_opt: { base: 85, range: 8, trend: 0.02 },
      dtwin_anomaly: { base: 0.2, range: 0.3, trend: 0 },
    };

    const config = configs[paramId] || { base: 50, range: 10, trend: 0 };
    const values = [];

    for (let i = 0; i < count; i++) {
      const trend = config.trend * i;
      const noise = (Math.random() - 0.5) * config.range;
      const cyclic = Math.sin(i / 30) * (config.range * 0.3);
      const value = config.base + trend + noise + cyclic;
      values.push(Math.max(0, parseFloat(value.toFixed(2))));
    }

    return values;
  };

  const series = selectedParams.map(param => ({
    name: param.name,
    units: param.unit,
    axis: param.axis,
    color: param.color,
    values: generateValues(param.id, dataPoints),
  }));

  return { times, series };
};
