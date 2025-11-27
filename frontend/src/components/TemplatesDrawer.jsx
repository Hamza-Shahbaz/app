import React, { useState } from 'react';
import { Search, Pin, Star, Clock } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { templates } from '../data/templates';

const TemplatesDrawer = ({ onTemplateSelect, selectedTemplate, isPinned, onPinToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const allTags = ['Energy', 'Solar', 'Battery', 'Grid', 'Weather'];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => template.tags.includes(tag));
    return matchesSearch && matchesTags;
  });

  const handleTagToggle = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-white">Templates</h2>
          <Button
            data-testid="pin-toggle-btn"
            variant="ghost"
            size="icon"
            onClick={onPinToggle}
            className={`h-8 w-8 ${isPinned ? 'text-indigo-400' : 'text-gray-400'} hover:text-white`}
          >
            <Pin className={`h-4 w-4 ${isPinned ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            data-testid="template-search-input"
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
          />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {allTags.map(tag => (
            <Badge
              key={tag}
              data-testid={`tag-${tag.toLowerCase()}`}
              variant={selectedTags.includes(tag) ? 'default' : 'outline'}
              className={`cursor-pointer text-xs ${
                selectedTags.includes(tag)
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'border-gray-600 text-gray-300 hover:bg-gray-700'
              }`}
              onClick={() => handleTagToggle(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Favorites Section */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-2 mb-2">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium text-gray-300">Favorites</span>
        </div>
        <div className="space-y-1">
          {templates.filter(t => t.isFavorite).slice(0, 3).map(template => (
            <div
              key={template.id}
              data-testid={`favorite-template-${template.id}`}
              className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer"
              onClick={() => onTemplateSelect(template)}
            >
              {template.name}
            </div>
          ))}
        </div>
      </div>

      {/* Templates List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            data-testid={`template-card-${template.id}`}
            onClick={() => onTemplateSelect(template)}
            className={`p-3 rounded-lg cursor-pointer transition-all ${
              selectedTemplate?.id === template.id
                ? 'bg-indigo-600 border border-indigo-500'
                : 'bg-gray-800 border border-gray-700 hover:bg-gray-750 hover:border-gray-600'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-sm font-medium text-white">{template.name}</h3>
              {template.isFavorite && (
                <Star className="h-3 w-3 text-yellow-400 fill-current" />
              )}
            </div>
            
            <div className="flex flex-wrap gap-1 mb-2">
              {template.tags.map(tag => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs bg-gray-700 text-gray-300"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="h-3 w-3" />
              <span>Last used: {template.lastUsed}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplatesDrawer;
