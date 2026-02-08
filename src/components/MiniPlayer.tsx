import React from 'react';
import { Video } from '../types';

interface MiniPlayerProps {
  video: Video;
  isPlaying: boolean;
  onPlayPause: () => void;
  onClose: () => void;
  onRestore: () => void;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({ 
  video, 
  isPlaying, 
  onPlayPause, 
  onClose, 
  onRestore 
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black shadow-lg z-40 flex items-center p-2 sm:p-3 animate-slide-up">
      <div 
        className="flex-1 flex items-center cursor-pointer"
        onClick={onRestore}
      >
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          className="w-16 h-12 sm:w-20 sm:h-14 object-cover mr-3 rounded"
        />
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm sm:text-base font-medium truncate">{video.title}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-1 sm:space-x-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlayPause();
          }}
          className="text-white p-2 hover:bg-gray-800 rounded-full transition-colors"
        >
          {isPlaying ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="text-white p-2 hover:bg-gray-800 rounded-full transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRestore();
          }}
          className="text-white p-2 hover:bg-gray-800 rounded-full transition-colors sm:hidden"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MiniPlayer;
