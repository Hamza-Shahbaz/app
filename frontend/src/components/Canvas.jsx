import React, { useRef, useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { X, RotateCcw, Download, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { generateMockData } from '../data/mockData';

const Canvas = ({
  selectedTemplate,
  selectedParams,
  dateRange,
  interval,
  isMarkerMode,
  isCompareMode,
  onRemoveParam,
  onOpenTemplates,
}) => {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState(null);
  const [zoomState, setZoomState] = useState({ start: 0, end: 100 });

  useEffect(() => {
    if (selectedTemplate && selectedParams.length > 0) {
      const data = generateMockData(selectedParams, interval);
      setChartData(data);
    } else {
      setChartData(null);
    }
  }, [selectedTemplate, selectedParams, interval]);

  const getChartOption = () => {
    if (!chartData) return {};

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    const series = chartData.series.map((s, idx) => ({
      name: s.name,
      type: 'line',
      data: s.values.map((val, i) => [chartData.times[i], val]),
      smooth: true,
      symbol: 'none',
      lineStyle: { width: 2 },
      color: s.color || colors[idx],
      yAxisIndex: s.axis === 'right' ? 1 : 0,
    }));

    const leftAxisSeries = chartData.series.filter(s => s.axis === 'left');
    const rightAxisSeries = chartData.series.filter(s => s.axis === 'right');

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        borderColor: '#374151',
        textStyle: { color: '#f9fafb' },
        axisPointer: {
          type: 'cross',
          crossStyle: { color: '#6b7280' },
        },
      },
      legend: {
        show: false,
      },
      grid: {
        left: '3%',
        right: rightAxisSeries.length > 0 ? '5%' : '3%',
        bottom: '15%',
        top: '8%',
        containLabel: true,
      },
      xAxis: {
        type: 'time',
        axisLine: { lineStyle: { color: '#374151' } },
        axisLabel: { color: '#9ca3af', fontSize: 11 },
        splitLine: { show: true, lineStyle: { color: '#1f2937', type: 'dashed' } },
      },
      yAxis: [
        {
          type: 'value',
          name: leftAxisSeries[0]?.units || '',
          nameTextStyle: { color: '#9ca3af', fontSize: 11 },
          axisLine: { lineStyle: { color: '#374151' } },
          axisLabel: { color: '#9ca3af', fontSize: 11 },
          splitLine: { lineStyle: { color: '#1f2937', type: 'dashed' } },
        },
        {
          type: 'value',
          name: rightAxisSeries[0]?.units || '',
          nameTextStyle: { color: '#9ca3af', fontSize: 11 },
          axisLine: { lineStyle: { color: '#374151' } },
          axisLabel: { color: '#9ca3af', fontSize: 11 },
          splitLine: { show: false },
        },
      ],
      series: series,
      dataZoom: [
        {
          type: 'inside',
          start: zoomState.start,
          end: zoomState.end,
          zoomOnMouseWheel: true,
          moveOnMouseMove: true,
        },
        {
          type: 'slider',
          start: zoomState.start,
          end: zoomState.end,
          height: 30,
          bottom: 10,
          borderColor: '#374151',
          fillerColor: 'rgba(99, 102, 241, 0.3)',
          handleStyle: {
            color: '#6366f1',
            borderColor: '#4f46e5',
          },
          textStyle: { color: '#9ca3af', fontSize: 10 },
          dataBackground: {
            lineStyle: { color: '#4b5563' },
            areaStyle: { color: '#1f2937' },
          },
        },
      ],
    };
  };

  const handleResetZoom = () => {
    setZoomState({ start: 0, end: 100 });
  };

  if (selectedParams.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-gray-900 rounded-lg border border-gray-700">
        <div className="text-center px-8">
          {!selectedTemplate ? (
            <>
              <FileText className="h-16 w-16 text-gray-600 mb-4 mx-auto" />
              <h2 className="text-xl font-semibold text-gray-300 mb-2">Select a Template to Begin</h2>
              <p className="text-sm text-gray-500 mb-4">Choose a template from the drawer to start analyzing trends</p>
              <Button
                data-testid="open-templates-cta-btn"
                onClick={onOpenTemplates}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Open Templates
              </Button>
            </>
          ) : (
            <>
              <div className="h-16 w-16 rounded-full bg-indigo-600/20 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-300 mb-2">Select Parameters</h2>
              <p className="text-sm text-gray-500">Choose up to 5 parameters from the right panel to visualize data</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      {/* Chart Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
        <div className="flex items-center gap-2">
          {selectedParams.map((param, idx) => (
            <div
              key={param.id}
              data-testid={`param-chip-${param.id}`}
              className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: `${param.color}20`,
                border: `1px solid ${param.color}`,
                color: param.color,
              }}
            >
              <span>{param.name}</span>
              <button
                data-testid={`remove-param-${param.id}`}
                onClick={() => onRemoveParam(param.id)}
                className="hover:bg-gray-800 rounded-full p-0.5 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            data-testid="reset-zoom-btn"
            variant="ghost"
            size="sm"
            onClick={handleResetZoom}
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset Zoom
          </Button>
          <Button
            data-testid="export-chart-btn"
            variant="ghost"
            size="sm"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <Download className="h-4 w-4 mr-1" />
            Export PNG
          </Button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="flex-1" data-testid="chart-container">
        {chartData && (
          <ReactECharts
            ref={chartRef}
            option={getChartOption()}
            style={{ height: '100%', width: '100%' }}
            opts={{ renderer: 'canvas' }}
          />
        )}
      </div>
    </div>
  );
};

export default Canvas;
