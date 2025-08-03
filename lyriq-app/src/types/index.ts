// LYRIQ Core Data Types

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  color: string;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
  version: number;
}

export interface Song {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  sections: LyricSection[];
  audio_clips: AudioClip[];
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
  version: number;
  mood?: 'happy' | 'sad' | 'energetic' | 'chill';
  feedback?: string;
}

export interface LyricSection {
  id: string;
  song_id?: string;
  type: SectionType;
  title?: string;
  content: string;
  order: number;
  is_collapsed: boolean;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
}

export interface AudioClip {
  id: string;
  song_id: string;
  user_id: string;
  blob_url: string;
  duration: number;
  notes?: string;
  linked_section_id?: string;
  created_at: Date;
  deleted_at?: Date;
}

export type SectionType = 
  | 'verse' 
  | 'chorus' 
  | 'bridge' 
  | 'pre-chorus'
  | 'outro' 
  | 'intro'
  | 'custom';

export const SECTION_TYPES: { value: SectionType; label: string }[] = [
  { value: 'verse', label: 'Verse' },
  { value: 'chorus', label: 'Chorus' },
  { value: 'bridge', label: 'Bridge' },
  { value: 'pre-chorus', label: 'Pre-Chorus' },
  { value: 'intro', label: 'Intro' },
  { value: 'outro', label: 'Outro' },
  { value: 'custom', label: 'Custom' },
];

// UI-specific types for the editor
export interface EditorSection {
  id: string;
  type: SectionType;
  content: string;
  isExpanded: boolean;
}