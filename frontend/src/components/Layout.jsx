import React, { useState, useEffect } from 'react';
import TopBar from './TopBar';
import TemplatesDrawer from './TemplatesDrawer';
import Canvas from './Canvas';
import ParametersPanel from './ParametersPanel';

const Layout = () => {
  const [isTemplatesOpen, setIsTemplatesOpen] = useState(true);
  const [isTemplatesPinned, setIsTemplatesPinned] = useState(false);
  const [isCanvasFullscreen, setIsCanvasFullscreen] = useState(false);
  const [isParamsCollapsed, setIsParamsCollapsed] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedParams, setSelectedParams] = useState([]);
  const [dateRange, setDateRange] = useState({ start: '2025-11-27', end: '2025-11-28' });
  const [interval, setInterval] = useState('10m');
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [isMarkerMode, setIsMarkerMode] = useState(false);
  const [autoApply, setAutoApply] = useState(true);
  const [pendingParams, setPendingParams] = useState([]);

  useEffect(() => {
    // Auto-collapse templates drawer after selection unless pinned
    if (selectedTemplate && !isTemplatesPinned) {
      const timer = setTimeout(() => {
        setIsTemplatesOpen(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [selectedTemplate, isTemplatesPinned]);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setSelectedParams([]);
    setPendingParams([]);
  };

  const handleParamToggle = (param) => {
    const targetParams = autoApply ? selectedParams : pendingParams;
    const setParams = autoApply ? setSelectedParams : setPendingParams;

    const exists = targetParams.find(p => p.id === param.id);
    if (exists) {
      setParams(targetParams.filter(p => p.id !== param.id));
    } else {
      if (targetParams.length >= 5) {
        return false; // Max 5 params
      }
      setParams([...targetParams, param]);
    }
    return true;
  };

  const handleApplyParams = () => {
    setSelectedParams(pendingParams);
  };

  const handleCancelParams = () => {
    setPendingParams(selectedParams);
  };

  const handleRemoveParam = (paramId) => {
    setSelectedParams(selectedParams.filter(p => p.id !== paramId));
    if (!autoApply) {
      setPendingParams(pendingParams.filter(p => p.id !== paramId));
    }
  };

  const handleClearAll = () => {
    setSelectedParams([]);
    if (!autoApply) {
      setPendingParams([]);
    }
  };

  return (
    <div className={`app-layout ${isCanvasFullscreen ? 'fullscreen' : ''}`}>
      <div className="topbar">
        <TopBar
          selectedTemplate={selectedTemplate}
          dateRange={dateRange}
          setDateRange={setDateRange}
          interval={interval}
          setInterval={setInterval}
          isCompareMode={isCompareMode}
          setIsCompareMode={setIsCompareMode}
          isMarkerMode={isMarkerMode}
          setIsMarkerMode={setIsMarkerMode}
          isCanvasFullscreen={isCanvasFullscreen}
          setIsCanvasFullscreen={setIsCanvasFullscreen}
          onTemplatesToggle={() => setIsTemplatesOpen(!isTemplatesOpen)}
        />
      </div>
      
      <div className={`templates-drawer ${!isTemplatesOpen ? 'collapsed' : ''}`}>
        <TemplatesDrawer
          onTemplateSelect={handleTemplateSelect}
          selectedTemplate={selectedTemplate}
          isPinned={isTemplatesPinned}
          onPinToggle={() => setIsTemplatesPinned(!isTemplatesPinned)}
        />
      </div>

      <div className="canvas-area">
        <Canvas
          selectedTemplate={selectedTemplate}
          selectedParams={selectedParams}
          dateRange={dateRange}
          interval={interval}
          isMarkerMode={isMarkerMode}
          isCompareMode={isCompareMode}
          onRemoveParam={handleRemoveParam}
          onOpenTemplates={() => setIsTemplatesOpen(true)}
        />
      </div>

      <div className={`params-panel ${isParamsCollapsed ? 'collapsed' : ''}`}>
        <ParametersPanel
          selectedParams={autoApply ? selectedParams : pendingParams}
          onParamToggle={handleParamToggle}
          onClearAll={handleClearAll}
          autoApply={autoApply}
          setAutoApply={setAutoApply}
          onApply={handleApplyParams}
          onCancel={handleCancelParams}
        />
      </div>
    </div>
  );
};

export default Layout;
