import { Plus } from 'lucide-react';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface TopBarProps {
  onMenuClick: () => void;
  title?: string;
}

export const TopBar = ({ onMenuClick, title = "[untitled]" }: TopBarProps) => {
  return (
    <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-center">
        {/* Center - Create Button */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Create</span>
          <button className={`p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ${TOUCH_TARGETS.minimum}`}>
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};