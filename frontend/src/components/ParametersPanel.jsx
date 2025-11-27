import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { parameterGroups } from '../data/parameters';
import { toast } from 'sonner';

const ParametersPanel = ({
  selectedParams,
  onParamToggle,
  onClearAll,
  autoApply,
  setAutoApply,
  onApply,
  onCancel,
}) => {
  const [expandedGroups, setExpandedGroups] = useState(['battery', 'grid']);

  const toggleGroup = (groupId) => {
    setExpandedGroups(prev =>
      prev.includes(groupId) ? prev.filter(id => id !== groupId) : [...prev, groupId]
    );
  };

  const handleParamToggle = (param) => {
    const success = onParamToggle(param);
    if (!success) {
      toast.error('Maximum 5 parameters allowed', {
        description: 'Please remove a parameter before adding a new one',
      });
    }
  };

  const isParamSelected = (paramId) => {
    return selectedParams.some(p => p.id === paramId);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-white">Parameters</h2>
          <Button
            data-testid="clear-all-btn"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="text-xs text-gray-400 hover:text-white"
          >
            Clear All
          </Button>
        </div>

        {/* Auto-Apply Toggle */}
        <div className="flex items-center justify-between p-2 rounded-lg bg-gray-800">
          <Label htmlFor="auto-apply" className="text-sm text-gray-300 cursor-pointer">
            Auto-Apply
          </Label>
          <Switch
            id="auto-apply"
            data-testid="auto-apply-toggle"
            checked={autoApply}
            onCheckedChange={setAutoApply}
          />
        </div>

        {/* Apply/Cancel Buttons */}
        {!autoApply && (
          <div className="flex gap-2 mt-3">
            <Button
              data-testid="apply-params-btn"
              onClick={onApply}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm"
            >
              Apply
            </Button>
            <Button
              data-testid="cancel-params-btn"
              onClick={onCancel}
              variant="outline"
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 text-sm"
            >
              Cancel
            </Button>
          </div>
        )}

        {/* Selected Count */}
        <div className="mt-3 text-xs text-gray-400">
          {selectedParams.length} / 5 parameters selected
        </div>
      </div>

      {/* Parameters List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {parameterGroups.map(group => (
          <div key={group.id} className="border border-gray-700 rounded-lg overflow-hidden">
            {/* Group Header */}
            <div
              data-testid={`param-group-${group.id}`}
              onClick={() => toggleGroup(group.id)}
              className="flex items-center justify-between p-3 bg-gray-800 cursor-pointer hover:bg-gray-750 transition-colors"
            >
              <div className="flex items-center gap-2">
                {expandedGroups.includes(group.id) ? (
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                )}
                <span className="text-sm font-medium text-white">{group.name}</span>
              </div>
              <Badge variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                {group.parameters.length}
              </Badge>
            </div>

            {/* Group Content */}
            {expandedGroups.includes(group.id) && (
              <div className="bg-gray-900">
                {/* Most Used */}
                {group.mostUsed && group.mostUsed.length > 0 && (
                  <div className="p-3 border-b border-gray-700">
                    <div className="flex items-center gap-1 mb-2">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-400">Most Used</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {group.mostUsed.map(paramId => {
                        const param = group.parameters.find(p => p.id === paramId);
                        if (!param) return null;
                        return (
                          <Badge
                            key={param.id}
                            data-testid={`most-used-${param.id}`}
                            onClick={() => handleParamToggle(param)}
                            className={`cursor-pointer text-xs ${
                              isParamSelected(param.id)
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                            }`}
                          >
                            {param.name}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Parameters Tree */}
                <div className="p-3 space-y-2">
                  {group.parameters.map(param => (
                    <div
                      key={param.id}
                      data-testid={`param-checkbox-${param.id}`}
                      className="flex items-center gap-2 p-2 rounded hover:bg-gray-800 transition-colors cursor-pointer"
                      onClick={() => handleParamToggle(param)}
                    >
                      <Checkbox
                        id={param.id}
                        checked={isParamSelected(param.id)}
                        onCheckedChange={() => handleParamToggle(param)}
                      />
                      <Label
                        htmlFor={param.id}
                        className="text-sm text-gray-300 cursor-pointer flex-1"
                      >
                        {param.name}
                      </Label>
                      <span className="text-xs text-gray-500">{param.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParametersPanel;
