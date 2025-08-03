import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { ChevronDown, Plus, Trash2, GripVertical, Music, Save, Check } from 'lucide-react';
import { Button, Card } from '../ui';
import { useAutoSave } from '../../hooks/useAutoSave';
import { TYPOGRAPHY, ANIMATION, TOUCH_TARGETS } from '../../styles/tokens';
import type { EditorSection, SectionType } from '../../types';
import { SECTION_TYPES } from '../../types';

interface LyricEditorProps {
  initialSections?: EditorSection[];
  onSectionsChange?: (sections: EditorSection[]) => void;
  autoSave?: boolean;
  songTitle?: string;
}

export const LyricEditor = ({
  initialSections = [
    { id: '1', type: 'verse', content: '', isExpanded: true },
    { id: '2', type: 'chorus', content: '', isExpanded: false },
  ],
  onSectionsChange,
  autoSave = true,
  songTitle = 'Untitled Song'
}: LyricEditorProps) => {
  const [sections, setSections] = useState<EditorSection[]>(initialSections);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const textareaRefs = useRef<{ [key: string]: HTMLTextAreaElement | null }>({});

  // Auto-save functionality
  useAutoSave(sections, {
    delay: 500,
    onSave: (data) => {
      if (autoSave) {
        setSaveStatus('saving');
        onSectionsChange?.(data);
        
        // Simulate save completion
        setTimeout(() => {
          setSaveStatus('saved');
          setTimeout(() => setSaveStatus('idle'), 2000);
        }, 300);
      }
    }
  });

  const updateSections = (newSections: EditorSection[]) => {
    setSections(newSections);
    if (!autoSave) {
      onSectionsChange?.(newSections);
    }
  };

  const toggleSection = (id: string) => {
    const newSections = sections.map(section => {
      if (section.id === id) {
        return { ...section, isExpanded: !section.isExpanded };
      }
      // LYRIQ improvement: Only one section expanded at a time for focus
      return { ...section, isExpanded: false };
    });
    updateSections(newSections);
  };

  const updateContent = (id: string, content: string) => {
    const newSections = sections.map(section =>
      section.id === id ? { ...section, content } : section
    );
    updateSections(newSections);
  };

  const addSection = () => {
    const newSection: EditorSection = {
      id: Date.now().toString(),
      type: 'verse',
      content: '',
      isExpanded: true
    };
    // Collapse all other sections when adding new one
    const collapsedSections = sections.map(s => ({ ...s, isExpanded: false }));
    updateSections([...collapsedSections, newSection]);
  };

  const removeSection = (id: string) => {
    if (sections.length > 1) {
      updateSections(sections.filter(section => section.id !== id));
    }
  };

  const changeSectionType = (id: string, newType: SectionType) => {
    const newSections = sections.map(section =>
      section.id === id ? { ...section, type: newType } : section
    );
    updateSections(newSections);
  };

  const autoResize = (textarea: HTMLTextAreaElement) => {
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  useEffect(() => {
    Object.values(textareaRefs.current).forEach(textarea => {
      if (textarea) autoResize(textarea);
    });
  }, [sections]);

  // Count total words and lines across all sections
  const totalWords = sections.reduce((count, section) => {
    return count + section.content.split(/\s+/).filter(word => word.length > 0).length;
  }, 0);

  const totalLines = sections.reduce((count, section) => {
    return count + section.content.split('\n').filter(line => line.trim().length > 0).length;
  }, 0);

  // Check if all sections are empty
  const allSectionsEmpty = sections.every(section => !section.content.trim());

  if (allSectionsEmpty) {
    return (
      <div className="w-full max-w-4xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-lg text-gray-600">Ask an</span>
            <button className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
              <Plus className="w-6 h-6 text-gray-600" />
            </button>
          </div>
          <p className="text-sm text-gray-500">Start writing your lyrics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {/* Simple Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-accentBlue rounded-xl p-2 shadow-md">
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className={`${TYPOGRAPHY.title} text-primaryDark`}>
              {songTitle}
            </h1>
            <div className="flex items-center gap-4 text-xs text-secondary">
              <span>{totalWords} words</span>
              <span>{totalLines} lines</span>
              <span>{sections.length} sections</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Auto-save status */}
          {autoSave && (
            <div className="flex items-center gap-1 text-xs text-secondary">
              {saveStatus === 'saving' && (
                <>
                  <Save className="w-3 h-3 animate-pulse" />
                  <span>Saving...</span>
                </>
              )}
              {saveStatus === 'saved' && (
                <>
                  <Check className="w-3 h-3 text-accentGreen" />
                  <span className="text-accentGreen">Saved</span>
                </>
              )}
            </div>
          )}
          
          <Button
            onClick={addSection}
            size="sm"
            className={`${TOUCH_TARGETS.minimum} px-4`}
            variant="primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Section
          </Button>
        </div>
      </div>

      {/* Reorderable Sections */}
      <Reorder.Group
        axis="y"
        values={sections}
        onReorder={updateSections}
        className="space-y-3"
      >
        <AnimatePresence>
          {sections.map((section) => (
            <Reorder.Item
              key={section.id}
              value={section}
              className="touch-manipulation"
            >
              <Card className="overflow-hidden bg-white border border-gray-200 shadow-sm">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: parseFloat(ANIMATION.normal) / 1000 }}
                >
                  {/* Enhanced Section Header */}
                  <div className="flex items-center bg-gray-50 border-b border-gray-200">
                    <button
                      className={`flex-1 flex items-center justify-between p-4 ${TOUCH_TARGETS.minimum} text-left hover:bg-gray-100 transition-colors duration-200`}
                      onClick={() => toggleSection(section.id)}
                    >
                      <div className="flex items-center gap-3">
                        <select
                          value={section.type}
                          onChange={(e) => {
                            e.stopPropagation();
                            changeSectionType(section.id, e.target.value as SectionType);
                          }}
                          className="bg-transparent border-none text-primaryDark font-semibold text-base focus:outline-none cursor-pointer hover:text-accentBlue transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {SECTION_TYPES.map(type => (
                            <option key={type.value} value={type.value} className="bg-white">
                              {type.label}
                            </option>
                          ))}
                        </select>
                        
                        {section.content && (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-secondary bg-gray-200 px-2 py-1 rounded-full">
                              {section.content.split('\n').filter(line => line.trim()).length} lines
                            </span>
                            <span className="text-xs text-secondary">
                              {section.content.split(/\s+/).filter(word => word.length > 0).length} words
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <motion.div
                        animate={{ rotate: section.isExpanded ? 180 : 0 }}
                        transition={{ duration: parseFloat(ANIMATION.normal) / 1000 }}
                      >
                        <ChevronDown className="w-5 h-5 text-secondary" />
                      </motion.div>
                    </button>
                    
                    {/* Action buttons */}
                    <div className="flex items-center border-l border-gray-200">
                      <div className={`p-3 cursor-grab active:cursor-grabbing hover:bg-gray-100 transition-colors ${TOUCH_TARGETS.minimum}`}>
                        <GripVertical className="w-4 h-4 text-secondary" />
                      </div>
                      {sections.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeSection(section.id)}
                          className={`${TOUCH_TARGETS.minimum} p-3 text-red-500 hover:text-red-600 hover:bg-red-50`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Collapsible Content with Improved Textarea */}
                  <AnimatePresence>
                    {section.isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ 
                          duration: parseFloat(ANIMATION.slow) / 1000, 
                          ease: 'easeInOut' 
                        }}
                        className="overflow-hidden"
                      >
                        <div className="p-4">
                          <textarea
                            ref={(el) => {
                              textareaRefs.current[section.id] = el;
                            }}
                            value={section.content}
                            onChange={(e) => {
                              updateContent(section.id, e.target.value);
                              autoResize(e.target);
                            }}
                            placeholder={`Write your ${section.type} lyrics here...\n\nTip: Press Enter for new lines`}
                            className="w-full min-h-[120px] resize-none border-0 bg-transparent p-0 text-base leading-relaxed focus:outline-none focus:ring-0 placeholder-gray-400"
                            style={{ 
                              fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                              lineHeight: '1.7'
                            }}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Card>
            </Reorder.Item>
          ))}
        </AnimatePresence>
      </Reorder.Group>

      {/* Empty State */}
      {sections.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="bg-gray-100 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-4">
            <Music className="w-8 h-8 text-secondary" />
          </div>
          <h3 className={`${TYPOGRAPHY.heading} text-primaryDark mb-2`}>
            Ready to write?
          </h3>
          <p className={`${TYPOGRAPHY.caption} text-secondary mb-6`}>
            Start your songwriting journey with your first section
          </p>
          <Button onClick={addSection} size="lg" variant="primary">
            <Plus className="w-5 h-5 mr-2" />
            Add First Section
          </Button>
        </motion.div>
      )}
    </div>
  );
};