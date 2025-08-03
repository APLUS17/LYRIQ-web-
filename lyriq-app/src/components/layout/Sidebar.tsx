import { Search, User, MoreHorizontal, Plus } from 'lucide-react';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: 'explore' | 'mumbl';
  onSectionChange: (section: 'explore' | 'mumbl') => void;
}

export const Sidebar = ({ isOpen, onClose, activeSection, onSectionChange }: SidebarProps) => {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-600">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-2 bg-gray-400 rounded-sm"></div>
          <div className="w-3 h-2 bg-gray-400 rounded-sm"></div>
          <div className="w-5 h-2 bg-gray-400 rounded-sm"></div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="px-4 space-y-1">
        {/* ChatGPT */}
        <button
          onClick={() => {
            onSectionChange('explore');
          }}
          className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${TOUCH_TARGETS.minimum} ${
            activeSection === 'explore' 
              ? 'bg-gray-100 text-gray-900' 
              : 'text-gray-700 hover:bg-gray-50'
          }`}
        >
          <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-sm"></div>
          </div>
          <span className="font-medium text-sm">ChatGPT</span>
        </button>

        {/* Explore GPTs */}
        <button
          className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-gray-700 hover:bg-gray-50"
        >
          <div className="w-6 h-6 bg-gray-200 rounded-sm flex items-center justify-center">
            <div className="grid grid-cols-2 gap-0.5">
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
            </div>
          </div>
          <span className="font-medium text-sm">Explore GPTs</span>
        </button>

        {/* Library */}
        <button
          className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-gray-700 hover:bg-gray-50"
        >
          <div className="w-6 h-6 bg-gray-200 rounded-sm flex items-center justify-center">
            <div className="w-3 h-2 bg-gray-600 rounded-sm"></div>
          </div>
          <span className="font-medium text-sm">Library</span>
        </button>
      </div>

      {/* Conversation History */}
      <div className="flex-1 px-4 py-4 space-y-4">
        {/* Today */}
        <div>
          <h3 className="text-xs font-medium text-gray-500 mb-2">Today</h3>
          <div className="space-y-1">
            <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-700">Hi How Are You</span>
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-700">Best V60 Recipe</span>
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-700">Custom Photo Mug Purchase</span>
            </button>
            <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-700">Future of Jobs 2025</span>
            </button>
          </div>
        </div>

        {/* Yesterday */}
        <div>
          <h3 className="text-xs font-medium text-gray-500 mb-2">Yesterday</h3>
          <div className="space-y-1">
            <button className="w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <span className="text-sm text-gray-700">Best Matcha Latte Recipe</span>
            </button>
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-4 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
            <span className="text-sm font-medium text-gray-700">Alex</span>
          </div>
          <button className="p-1 rounded hover:bg-gray-100 transition-colors">
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-gray-800">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gradient-to-br from-green-400 to-blue-500 rounded-sm flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-sm"></div>
            </div>
            <span>ChatGPT</span>
          </div>
          <div className="flex items-center gap-1">
            <span>curated by</span>
            <div className="w-4 h-4 bg-gray-600 rounded-sm"></div>
          </div>
        </div>
      </div>
    </div>
  );
};