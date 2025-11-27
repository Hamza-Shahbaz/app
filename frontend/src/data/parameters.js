export const parameterGroups = [
  {
    id: 'battery',
    name: 'Battery',
    mostUsed: ['batt_soc', 'batt_volt'],
    parameters: [
      { id: 'batt_soc', name: 'SOC', unit: '%', color: '#3b82f6', axis: 'left' },
      { id: 'batt_volt', name: 'Voltage', unit: 'V', color: '#10b981', axis: 'right' },
      { id: 'batt_current', name: 'Current', unit: 'A', color: '#f59e0b', axis: 'right' },
      { id: 'batt_power', name: 'Power', unit: 'kW', color: '#ef4444', axis: 'left' },
      { id: 'batt_temp', name: 'Temperature', unit: '°C', color: '#8b5cf6', axis: 'right' },
    ],
  },
  {
    id: 'grid',
    name: 'Grid',
    mostUsed: ['grid_volt', 'grid_freq'],
    parameters: [
      { id: 'grid_volt', name: 'Voltage', unit: 'V', color: '#3b82f6', axis: 'right' },
      { id: 'grid_freq', name: 'Frequency', unit: 'Hz', color: '#10b981', axis: 'right' },
      { id: 'grid_power', name: 'Power', unit: 'kW', color: '#f59e0b', axis: 'left' },
      { id: 'grid_current', name: 'Current', unit: 'A', color: '#ef4444', axis: 'right' },
    ],
  },
  {
    id: 'genset',
    name: 'Genset',
    mostUsed: ['genset_power'],
    parameters: [
      { id: 'genset_power', name: 'Power', unit: 'kW', color: '#3b82f6', axis: 'left' },
      { id: 'genset_volt', name: 'Voltage', unit: 'V', color: '#10b981', axis: 'right' },
      { id: 'genset_freq', name: 'Frequency', unit: 'Hz', color: '#f59e0b', axis: 'right' },
      { id: 'genset_fuel', name: 'Fuel Level', unit: 'L', color: '#ef4444', axis: 'left' },
    ],
  },
  {
    id: 'solar',
    name: 'Solar',
    mostUsed: ['solar_power', 'solar_irr'],
    parameters: [
      { id: 'solar_power', name: 'Power', unit: 'kW', color: '#3b82f6', axis: 'left' },
      { id: 'solar_volt', name: 'Voltage', unit: 'V', color: '#10b981', axis: 'right' },
      { id: 'solar_current', name: 'Current', unit: 'A', color: '#f59e0b', axis: 'right' },
      { id: 'solar_irr', name: 'Irradiance', unit: 'W/m²', color: '#ef4444', axis: 'right' },
      { id: 'solar_temp', name: 'Panel Temp', unit: '°C', color: '#8b5cf6', axis: 'right' },
    ],
  },
  {
    id: 'weather',
    name: 'Weather',
    mostUsed: ['weather_temp'],
    parameters: [
      { id: 'weather_temp', name: 'Temperature', unit: '°C', color: '#3b82f6', axis: 'right' },
      { id: 'weather_humid', name: 'Humidity', unit: '%', color: '#10b981', axis: 'left' },
      { id: 'weather_wind', name: 'Wind Speed', unit: 'm/s', color: '#f59e0b', axis: 'right' },
      { id: 'weather_press', name: 'Pressure', unit: 'hPa', color: '#ef4444', axis: 'right' },
    ],
  },
  {
    id: 'dtwin',
    name: 'DTwin',
    mostUsed: [],
    parameters: [
      { id: 'dtwin_pred', name: 'Prediction', unit: 'kW', color: '#3b82f6', axis: 'left' },
      { id: 'dtwin_opt', name: 'Optimization', unit: '%', color: '#10b981', axis: 'left' },
      { id: 'dtwin_anomaly', name: 'Anomaly Score', unit: '', color: '#f59e0b', axis: 'left' },
    ],
  },
];
