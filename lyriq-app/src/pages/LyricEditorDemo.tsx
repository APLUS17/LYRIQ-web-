import { useState } from 'react';
import { LyricEditor } from '../components/editor/LyricEditor';
import type { EditorSection } from '../types';

export const LyricEditorDemo = () => {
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
    console.log('Auto-saved sections:', newSections);
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <LyricEditor 
        initialSections={sections}
        onSectionsChange={handleSectionsChange}
        autoSave={true}
        songTitle="Moving Forward"
      />
    </div>
  );
};