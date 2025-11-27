import React from 'react';
import { Menu, Calendar, Clock, ZoomIn, ZoomOut, Maximize2, Minimize2, MapPin, GitCompare, Download } from 'lucide-react';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const TopBar = ({
  selectedTemplate,
  dateRange,
  setDateRange,
  interval,
  setInterval,
  isCompareMode,
  setIsCompareMode,
  isMarkerMode,
  setIsMarkerMode,
  isCanvasFullscreen,
  setIsCanvasFullscreen,
  onTemplatesToggle,
}) => {
  return (
    <div className="h-full flex items-center justify-between px-4 gap-4">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <Button
          data-testid="templates-toggle-btn"
          variant="ghost"
          size="icon"
          onClick={onTemplatesToggle}
          className="text-gray-300 hover:text-white hover:bg-gray-700"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Select defaultValue="site1">
          <SelectTrigger data-testid="site-selector" className="w-[140px] bg-gray-700 border-gray-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="site1">Site Alpha</SelectItem>
            <SelectItem value="site2">Site Beta</SelectItem>
            <SelectItem value="site3">Site Gamma</SelectItem>
          </SelectContent>
        </Select>

        <div className="h-6 w-px bg-gray-600" />

        <span className="text-sm font-medium text-gray-300">
          {selectedTemplate ? selectedTemplate.name : 'Select Template'}
        </span>
      </div>

      {/* Center Section */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 text-gray-300 hover:text-white hover:bg-gray-700"
        >
          <Calendar className="h-4 w-4" />
          <span className="text-xs">{dateRange.start} - {dateRange.end}</span>
        </Button>

        <Select value={interval} onValueChange={setInterval}>
          <SelectTrigger data-testid="interval-selector" className="w-[100px] bg-gray-700 border-gray-600 text-white text-xs">
            <Clock className="h-3 w-3 mr-1" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1m">1 min</SelectItem>
            <SelectItem value="5m">5 min</SelectItem>
            <SelectItem value="10m">10 min</SelectItem>
            <SelectItem value="30m">30 min</SelectItem>
            <SelectItem value="1h">1 hour</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        <Button
          data-testid="zoom-in-btn"
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-300 hover:text-white hover:bg-gray-700"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button
          data-testid="zoom-out-btn"
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-300 hover:text-white hover:bg-gray-700"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>

        <div className="h-6 w-px bg-gray-600" />

        <Button
          data-testid="marker-toggle-btn"
          variant={isMarkerMode ? 'default' : 'ghost'}
          size="icon"
          onClick={() => setIsMarkerMode(!isMarkerMode)}
          className={`h-8 w-8 ${isMarkerMode ? 'bg-indigo-600 hover:bg-indigo-700' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
        >
          <MapPin className="h-4 w-4" />
        </Button>

        <Button
          data-testid="compare-toggle-btn"
          variant={isCompareMode ? 'default' : 'ghost'}
          size="icon"
          onClick={() => setIsCompareMode(!isCompareMode)}
          className={`h-8 w-8 ${isCompareMode ? 'bg-indigo-600 hover:bg-indigo-700' : 'text-gray-300 hover:text-white hover:bg-gray-700'}`}
        >
          <GitCompare className="h-4 w-4" />
        </Button>

        <Button
          data-testid="fullscreen-toggle-btn"
          variant="ghost"
          size="icon"
          onClick={() => setIsCanvasFullscreen(!isCanvasFullscreen)}
          className="h-8 w-8 text-gray-300 hover:text-white hover:bg-gray-700"
        >
          {isCanvasFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </Button>

        <Button
          data-testid="export-btn"
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-gray-300 hover:text-white hover:bg-gray-700"
        >
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default TopBar;
