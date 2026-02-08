import React from 'react';
import { VideoCategory } from '../types';
import VideoCard from './VideoCard';

interface VideoFeedProps {
  categories: VideoCategory[];
  onVideoSelect: (video: any, category: any) => void;
}

const VideoFeed: React.FC<VideoFeedProps> = ({ categories, onVideoSelect }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Video Player</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {categories.map((category) => (
          <section key={category.category.slug} className="mb-6 sm:mb-8">
            <div className="flex items-center mb-3 sm:mb-4">
              <img 
                src={category.category.iconUrl} 
                alt={category.category.name}
                className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3"
              />
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {category.category.name}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
              {category.contents.map((video) => (
                <VideoCard
                  key={video.slug}
                  video={video}
                  onClick={() => onVideoSelect(video, category)}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default VideoFeed;
