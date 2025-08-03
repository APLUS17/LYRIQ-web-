import { motion, AnimatePresence } from 'framer-motion';
import { X, Music, Mic, Search, User } from 'lucide-react';
import { COLORS, ANIMATION, TOUCH_TARGETS } from '../../styles/tokens';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: 'explore' | 'mumbl';
  onSectionChange: (section: 'explore' | 'mumbl') => void;
}

export const Sidebar = ({ isOpen, onClose, activeSection, onSectionChange }: SidebarProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ 
              duration: parseFloat(ANIMATION.normal) / 1000,
              ease: "easeOut"
            }}
            className="fixed left-0 top-0 h-full w-70 bg-white shadow-lg z-50 flex flex-col"
            style={{ width: '280px' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: COLORS.accentBlue }}
                >
                  <Music className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900">LYRIQ</span>
              </div>
              
              <button
                onClick={onClose}
                className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${TOUCH_TARGETS.minimum}`}
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 p-4 space-y-2">
              {/* Explore LYRIQs */}
              <button
                onClick={() => {
                  onSectionChange('explore');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${TOUCH_TARGETS.minimum} ${
                  activeSection === 'explore' 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Search className="w-5 h-5" />
                <span className="font-medium">Explore LYRIQs</span>
              </button>

              {/* MUMBL */}
              <button
                onClick={() => {
                  onSectionChange('mumbl');
                  onClose();
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${TOUCH_TARGETS.minimum} ${
                  activeSection === 'mumbl' 
                    ? 'bg-pink-50 text-pink-600' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Mic className="w-5 h-5" />
                <span className="font-medium">MUMBL</span>
              </button>

              {/* Divider */}
              <div className="border-t border-gray-200 my-4" />

              {/* Profile */}
              <button
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${TOUCH_TARGETS.minimum} text-gray-700 hover:bg-gray-100`}
              >
                <User className="w-5 h-5" />
                <span className="font-medium">Profile</span>
              </button>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Made for songwriters, by songwriters
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};