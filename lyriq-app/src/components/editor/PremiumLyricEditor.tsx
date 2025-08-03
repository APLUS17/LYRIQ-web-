import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  ChevronDown, 
  Plus, 
  Trash2, 
  GripVertical, 
  Music, 
  Save, 
  Check, 
  Sparkles,
  Mic2,
  Headphones,
  Zap
} from 'lucide-react';
import { Button } from '../ui';
import { useAutoSave } from '../../hooks/useAutoSave';
import { TYPOGRAPHY, ANIMATION, TOUCH_TARGETS, COLORS } from '../../styles/tokens';
import type { EditorSection, SectionType } from '../../types';
import { SECTION_TYPES } from '../../types';

interface PremiumLyricEditorProps {
  initialSections?: EditorSection[];
  onSectionsChange?: (sections: EditorSection[]) => void;
  autoSave?: boolean;
  songTitle?: string;
}

export const PremiumLyricEditor = ({
  initialSections = [
    { id: '1', type: 'verse', content: '', isExpanded: true },
    { id: '2', type: 'chorus', content: '', isExpanded: false },
  ],
  onSectionsChange,
  autoSave = true,
  songTitle = 'Untitled Song'
}: PremiumLyricEditorProps) => {
  const [sections, setSections] = useState<EditorSection[]>(initialSections);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const textareaRefs = useRef<{ [key: string]: HTMLTextAreaElement | null }>({});

  // Auto-save functionality
  useAutoSave(sections, {
    delay: 500,
    onSave: (data) => {
      if (autoSave) {
        setSaveStatus('saving');
        onSectionsChange?.(data);
        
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
      return { ...section, isExpanded: false };
    });
    updateSections(newSections);
    setActiveSection(id);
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
    const collapsedSections = sections.map(s => ({ ...s, isExpanded: false }));
    updateSections([...collapsedSections, newSection]);
    setActiveSection(newSection.id);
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

  // Statistics
  const totalWords = sections.reduce((count, section) => {
    return count + section.content.split(/\s+/).filter(word => word.length > 0).length;
  }, 0);

  const totalLines = sections.reduce((count, section) => {
    return count + section.content.split('\n').filter(line => line.trim().length > 0).length;
  }, 0);

  // Section type colors for visual distinction
  const getSectionGlow = (type: SectionType) => {
    switch (type) {
      case 'chorus': return 'glow-purple';
      case 'verse': return 'glow-cyan';
      case 'bridge': return 'glow-pink';
      default: return '';
    }
  };

  const getSectionIcon = (type: SectionType) => {
    switch (type) {
      case 'chorus': return <Sparkles className="w-4 h-4" />;
      case 'verse': return <Mic2 className="w-4 h-4" />;
      case 'bridge': return <Zap className="w-4 h-4" />;
      default: return <Headphones className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: COLORS.bgPrimary }}>
      <div className="mobile-container space-y-6">
        {/* Premium Header with Gradient Brand */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: parseFloat(ANIMATION.normal) / 1000, ease: "easeOut" }}
          className="glass-card rounded-3xl p-6 relative overflow-hidden"
        >
          {/* Gradient overlay */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{ background: COLORS.gradients.primary }}
          />
          
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center gap-4">
              {/* Premium Logo */}
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", ...ANIMATION.spring.gentle }}
              >
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style={{ background: COLORS.gradients.primary }}
                >
                  <Music className="w-7 h-7 text-white relative z-10" />
                  <div className="absolute inset-0 bg-white opacity-10" />
                </div>
              </motion.div>
              
              <div>
                <h1 className={`${TYPOGRAPHY.title} gradient-text font-bold mb-1`}>
                  {songTitle}
                </h1>
                <div className="flex items-center gap-4 text-xs" style={{ color: COLORS.textTertiary }}>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS.accentCyan }} />
                    {totalWords} words
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS.accentPurple }} />
                    {totalLines} lines
                  </span>
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS.accentPink }} />
                    {sections.length} sections
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Auto-save status with glow */}
              {autoSave && (
                <motion.div 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
                  style={{ 
                    backgroundColor: saveStatus === 'saved' ? COLORS.glass.light : COLORS.bgSecondary,
                    borderColor: saveStatus === 'saved' ? COLORS.accentGreen : COLORS.glass.light,
                    color: saveStatus === 'saved' ? COLORS.accentGreen : COLORS.textSecondary
                  }}
                  animate={{ 
                    boxShadow: saveStatus === 'saved' ? '0 0 20px rgba(16, 185, 129, 0.3)' : 'none'
                  }}
                >
                  {saveStatus === 'saving' && (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                        <Save className="w-3 h-3" />
                      </motion.div>
                      <span className="text-xs font-medium">Saving...</span>
                    </>
                  )}
                  {saveStatus === 'saved' && (
                    <>
                      <Check className="w-3 h-3" />
                      <span className="text-xs font-medium">Saved</span>
                    </>
                  )}
                </motion.div>
              )}
              
              {/* Premium Add Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  onClick={addSection}
                  size="md"
                  className={`${TOUCH_TARGETS.minimum} px-6 rounded-2xl relative overflow-hidden group`}
                  style={{ 
                    background: COLORS.gradients.secondary,
                    border: 'none',
                    color: 'white'
                  }}
                >
                  <div className="flex items-center gap-2 relative z-10">
                    <Plus className="w-4 h-4" />
                    <span className="font-semibold">Add Section</span>
                  </div>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Reorderable Sections with Premium Styling */}
        <Reorder.Group
          axis="y"
          values={sections}
          onReorder={updateSections}
          className="space-y-4"
        >
          <AnimatePresence>
            {sections.map((section, index) => (
              <Reorder.Item
                key={section.id}
                value={section}
                className="touch-manipulation"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ 
                    duration: parseFloat(ANIMATION.normal) / 1000,
                    ease: "easeOut",
                    delay: index * 0.1
                  }}
                  className={`glass-card rounded-3xl overflow-hidden relative group ${getSectionGlow(section.type)}`}
                  whileHover={{ y: -2 }}
                >
                  {/* Enhanced Section Header */}
                  <div className="glass-header relative">
                    <button
                      className={`w-full flex items-center justify-between p-5 ${TOUCH_TARGETS.minimum} text-left transition-all duration-300 group-hover:bg-white group-hover:bg-opacity-5`}
                      onClick={() => toggleSection(section.id)}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div 
                          className="flex items-center gap-3"
                          whileHover={{ x: 2 }}
                        >
                          <div 
                            className="p-2 rounded-xl"
                            style={{ 
                              background: COLORS.glass.medium,
                              color: COLORS.textPrimary
                            }}
                          >
                            {getSectionIcon(section.type)}
                          </div>
                          
                          <select
                            value={section.type}
                            onChange={(e) => {
                              e.stopPropagation();
                              changeSectionType(section.id, e.target.value as SectionType);
                            }}
                            className="bg-transparent border-none font-bold text-lg cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 transition-all focus:outline-none"
                            style={{ color: COLORS.textPrimary }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {SECTION_TYPES.map(type => (
                              <option 
                                key={type.value} 
                                value={type.value}
                                style={{ 
                                  backgroundColor: COLORS.bgSecondary,
                                  color: COLORS.textPrimary 
                                }}
                              >
                                {type.label}
                              </option>
                            ))}
                          </select>
                        </motion.div>
                        
                        {section.content && (
                          <motion.div 
                            className="flex items-center gap-3"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                          >
                            <div 
                              className="px-3 py-1 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: COLORS.glass.light,
                                color: COLORS.textSecondary 
                              }}
                            >
                              {section.content.split('\n').filter(line => line.trim()).length} lines
                            </div>
                            <div 
                              className="px-3 py-1 rounded-full text-xs font-medium"
                              style={{ 
                                backgroundColor: COLORS.glass.light,
                                color: COLORS.textSecondary 
                              }}
                            >
                              {section.content.split(/\s+/).filter(word => word.length > 0).length} words
                            </div>
                          </motion.div>
                        )}
                      </div>
                      
                      <motion.div
                        animate={{ rotate: section.isExpanded ? 180 : 0 }}
                        transition={{ duration: parseFloat(ANIMATION.normal) / 1000, ease: "easeOut" }}
                      >
                        <ChevronDown className="w-5 h-5" style={{ color: COLORS.textSecondary }} />
                      </motion.div>
                    </button>
                    
                    {/* Action buttons with enhanced styling */}
                    <div 
                      className="absolute right-5 top-1/2 transform -translate-y-1/2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      style={{ pointerEvents: 'none' }}
                    >
                      <motion.div 
                        className={`p-2 cursor-grab active:cursor-grabbing rounded-xl transition-all duration-200 ${TOUCH_TARGETS.minimum}`}
                        style={{ 
                          backgroundColor: COLORS.glass.light,
                          pointerEvents: 'all'
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <GripVertical className="w-4 h-4" style={{ color: COLORS.textSecondary }} />
                      </motion.div>
                      
                      {sections.length > 1 && (
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeSection(section.id);
                            }}
                            className={`${TOUCH_TARGETS.minimum} p-2 rounded-xl border-0`}
                            style={{ 
                              backgroundColor: COLORS.glass.light,
                              color: COLORS.error,
                              pointerEvents: 'all'
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Collapsible Content */}
                  <AnimatePresence>
                    {section.isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ 
                          duration: parseFloat(ANIMATION.slow) / 1000, 
                          ease: "easeOut" 
                        }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 relative">
                          {/* Subtle gradient overlay for writing area */}
                          <div 
                            className="absolute inset-0 opacity-5"
                            style={{ background: COLORS.gradients.glow }}
                          />
                          
                          <textarea
                            ref={(el) => {
                              textareaRefs.current[section.id] = el;
                            }}
                            value={section.content}
                            onChange={(e) => {
                              updateContent(section.id, e.target.value);
                              autoResize(e.target);
                            }}
                            onFocus={() => setActiveSection(section.id)}
                            placeholder={`Write your ${section.type} lyrics here...\n\nLet your creativity flow...`}
                            className="w-full min-h-[150px] resize-none border-0 bg-transparent p-0 text-base leading-relaxed focus:outline-none placeholder-opacity-60 lyric-scroll relative z-10"
                            style={{ 
                              fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                              lineHeight: '1.8',
                              color: COLORS.textPrimary,
                              fontSize: '16px'
                            }}
                          />
                          
                          {/* Character count for active section */}
                          {activeSection === section.id && section.content && (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="absolute bottom-4 right-4 text-xs"
                              style={{ color: COLORS.textMuted }}
                            >
                              {section.content.length} characters
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>

        {/* Premium Empty State */}
        {sections.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: parseFloat(ANIMATION.slow) / 1000, ease: "easeOut" }}
            className="text-center py-16"
          >
            <motion.div 
              className="glass-card rounded-3xl p-12 mx-4 relative overflow-hidden"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(99, 102, 241, 0.2)',
                  '0 0 40px rgba(236, 72, 153, 0.2)',
                  '0 0 20px rgba(99, 102, 241, 0.2)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div 
                className="absolute inset-0 opacity-10"
                style={{ background: COLORS.gradients.primary }}
              />
              
              <div className="relative">
                <motion.div 
                  className="w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center"
                  style={{ background: COLORS.gradients.secondary }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Music className="w-10 h-10 text-white" />
                </motion.div>
                
                <h3 className={`${TYPOGRAPHY.title} gradient-text mb-3`}>
                  Ready to Create?
                </h3>
                <p className={`${TYPOGRAPHY.body} mb-8 max-w-md mx-auto leading-relaxed`} style={{ color: COLORS.textSecondary }}>
                  Your songwriting journey begins with a single verse. Let LYRIQ be your creative companion.
                </p>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={addSection} 
                    size="lg"
                    className="rounded-2xl px-8 py-4 relative overflow-hidden group"
                    style={{ 
                      background: COLORS.gradients.primary,
                      border: 'none',
                      color: 'white'
                    }}
                  >
                    <div className="flex items-center gap-3 relative z-10">
                      <Sparkles className="w-5 h-5" />
                      <span className="font-bold">Start Writing</span>
                    </div>
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};