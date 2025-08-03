import { useState } from 'react';
import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';
import { ExplorePage } from '../explore/ExplorePage';
import { LyricEditor } from '../editor/LyricEditor';
import type { EditorSection } from '../../types';

type AppSection = 'explore' | 'mumbl' | 'editor';
type ExploreTab = 'songs' | 'verses' | 'collections';

export const AppLayout = () => {
  const [activeSection, setActiveSection] = useState<AppSection>('editor'); // Default to editor
  const [activeExploreTab, setActiveExploreTab] = useState<ExploreTab>('songs');

  // Sample lyric editor data
  const [sections, setSections] = useState<EditorSection[]>([
    { 
      id: '1', 
      type: 'verse', 
      content: `Walking down this empty street
Thinking about the words we said
Every step feels incomplete
Without you here instead`, 
      isExpanded: true 
    },
    { 
      id: '2', 
      type: 'chorus', 
      content: `But I'll keep on moving forward
Through the rain and through the pain
Every ending is a new start
And I'll find my way again`, 
      isExpanded: false 
    },
    { 
      id: '3', 
      type: 'bridge', 
      content: '', 
      isExpanded: false 
    }
  ]);

  const handleSectionsChange = (newSections: EditorSection[]) => {
    setSections(newSections);
  };

  const handleSectionChange = (section: 'explore' | 'mumbl') => {
    if (section === 'explore') {
      setActiveSection('explore');
    } else if (section === 'mumbl') {
      // For now, MUMBL opens the editor - in future this would be voice recording
      setActiveSection('editor');
    }
  };

  const getPageTitle = () => {
    switch (activeSection) {
      case 'explore':
        return 'Explore LYRIQs';
      case 'mumbl':
        return 'MUMBL';
      case 'editor':
        return 'Moving Forward';
      default:
        return '[untitled]';
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'explore':
        return (
          <ExplorePage 
            activeTab={activeExploreTab}
            onTabChange={setActiveExploreTab}
          />
        );
      case 'editor':
        return (
          <div className="p-4">
            <LyricEditor 
              initialSections={sections}
              onSectionsChange={handleSectionsChange}
              autoSave={true}
              songTitle="Moving Forward"
            />
          </div>
        );
      default:
        return (
          <div className="p-4">
            <LyricEditor 
              initialSections={sections}
              onSectionsChange={handleSectionsChange}
              autoSave={true}
              songTitle="Moving Forward"
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Fixed Sidebar */}
      <div className="w-70 bg-white border-r border-gray-200 flex-shrink-0" style={{ width: '280px' }}>
        <Sidebar
          isOpen={true}
          onClose={() => {}}
          activeSection={activeSection === 'editor' ? 'mumbl' : activeSection}
          onSectionChange={handleSectionChange}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <TopBar 
          onMenuClick={() => {}}
          title={getPageTitle()}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};