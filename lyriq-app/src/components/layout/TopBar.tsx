import { Menu, Bell, User } from 'lucide-react';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface TopBarProps {
  onMenuClick: () => void;
  title?: string;
}

export const TopBar = ({ onMenuClick, title = "[untitled]" }: TopBarProps) => {
  return (
    <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Left side - Menu */}
        <button
          onClick={onMenuClick}
          className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${TOUCH_TARGETS.minimum}`}
        >
          <Menu className="w-5 h-5 text-gray-700" />
        </button>

        {/* Center - Title */}
        <h1 className="text-lg font-bold text-gray-900 truncate px-4">
          {title}
        </h1>

        {/* Right side - Actions */}
        <div className="flex items-center gap-2">
          <button className={`p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ${TOUCH_TARGETS.minimum}`}>
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className={`p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ${TOUCH_TARGETS.minimum}`}>
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};