import { motion } from 'framer-motion';
import { Play, Heart, MoreHorizontal, Music, Mic2, Archive } from 'lucide-react';
import { Card } from '../ui';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface ExplorePageProps {
  activeTab: 'songs' | 'verses' | 'collections';
  onTabChange: (tab: 'songs' | 'verses' | 'collections') => void;
}

export const ExplorePage = ({ activeTab, onTabChange }: ExplorePageProps) => {
  const tabs = [
    { id: 'songs' as const, label: 'Songs', icon: Music },
    { id: 'verses' as const, label: 'Verses', icon: Mic2 },
    { id: 'collections' as const, label: 'Collections', icon: Archive },
  ];

  // Sample data - would come from API in real app
  const sampleSongs = [
    {
      id: '1',
      title: 'Waves',
      artist: 'Alex Smith',
      thumbnail: '🌊',
      plays: '2.1k',
      likes: '432',
    },
    {
      id: '2', 
      title: 'Trendy',
      artist: 'Alexsmith',
      thumbnail: '🏠',
      plays: '1.8k',
      likes: '321',
    },
  ];

  const sampleVerses = [
    {
      id: '1',
      content: 'Walking down this empty street at midnight\nCity lights dancing in the rain\nEvery shadow tells a story...',
      artist: 'Alex Smith',
      likes: '89',
      type: 'Verse 1',
    },
    {
      id: '2',
      content: 'But I\'ll keep on moving forward\nThrough the storm and through the pain\nEvery ending is a new beginning...',
      artist: 'Sarah Johnson',
      likes: '156',
      type: 'Chorus',
    },
  ];

  const sampleCollections = [
    {
      id: '1',
      title: 'Midnight Vibes',
      songCount: 12,
      creator: 'Alex Smith',
      thumbnail: '🌙',
    },
    {
      id: '2',
      title: 'Uplifting Anthems',
      songCount: 8,
      creator: 'Music Team',
      thumbnail: '⚡',
    },
  ];

  const renderSongs = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
      {sampleSongs.map((song, index) => (
        <motion.div
          key={song.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="p-0 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              {/* Thumbnail */}
              <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-4xl">
                {song.thumbnail}
              </div>
              
              {/* Play button overlay */}
              <button className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-30 transition-all group">
                <div className="bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all">
                  <Play className="w-6 h-6 text-gray-900 ml-1" />
                </div>
              </button>
            </div>
            
            {/* Song info */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{song.title}</h3>
                  <p className="text-sm text-gray-600 truncate">{song.artist}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>{song.plays} plays</span>
                    <span>{song.likes} likes</span>
                  </div>
                </div>
                <button className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${TOUCH_TARGETS.minimum}`}>
                  <MoreHorizontal className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  const renderVerses = () => (
    <div className="space-y-4 p-4">
      {sampleVerses.map((verse, index) => (
        <motion.div
          key={verse.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                  {verse.type}
                </span>
                <span className="text-sm text-gray-600">{verse.artist}</span>
              </div>
              <button className={`p-1 rounded-full hover:bg-gray-100 transition-colors ${TOUCH_TARGETS.minimum}`}>
                <Heart className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3 mb-3">
              <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line font-mono">
                {verse.content}
              </p>
            </div>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{verse.likes} likes</span>
              <button className="text-blue-600 hover:text-blue-700 font-medium">
                Use in song
              </button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  const renderCollections = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
      {sampleCollections.map((collection, index) => (
        <motion.div
          key={collection.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="p-4 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl">
                {collection.thumbnail}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{collection.title}</h3>
                <p className="text-sm text-gray-600">{collection.songCount} songs</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">by {collection.creator}</span>
              <button className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full hover:bg-blue-700 transition-colors">
                Follow
              </button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-2 transition-all ${TOUCH_TARGETS.minimum} ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'songs' && renderSongs()}
        {activeTab === 'verses' && renderVerses()}
        {activeTab === 'collections' && renderCollections()}
      </div>
    </div>
  );
};