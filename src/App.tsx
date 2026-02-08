import React, { useState } from 'react';
import { Video, VideoCategory } from './types';
import { videoData } from './data/videos';
import VideoFeed from './components/VideoFeed';
import VideoPlayer from './components/VideoPlayer';
import MiniPlayer from './components/MiniPlayer';

type AppState = 'feed' | 'player' | 'mini';

function App() {
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [currentCategory, setCurrentCategory] = useState<VideoCategory | null>(null);
  const [appState, setAppState] = useState<AppState>('feed');
  const [isPlaying, setIsPlaying] = useState(true);

  const handleVideoSelect = (video: Video, category: VideoCategory) => {
    setCurrentVideo(video);
    setCurrentCategory(category);
    setAppState('player');
    setIsPlaying(true);
  };

  const handleVideoChange = (video: Video, category: VideoCategory) => {
    setCurrentVideo(video);
    setCurrentCategory(category);
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setAppState('mini');
  };

  const handleRestorePlayer = () => {
    setAppState('player');
  };

  const handleCloseMiniPlayer = () => {
    setCurrentVideo(null);
    setCurrentCategory(null);
    setAppState('feed');
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative">
      {appState === 'feed' && (
        <VideoFeed 
          categories={videoData} 
          onVideoSelect={handleVideoSelect}
        />
      )}
      
      {appState === 'player' && currentVideo && currentCategory && (
        <VideoPlayer
          video={currentVideo}
          category={currentCategory}
          onClose={handleClosePlayer}
          onVideoChange={handleVideoChange}
        />
      )}
      
      {appState === 'mini' && currentVideo && (
        <>
          <VideoFeed 
            categories={videoData} 
            onVideoSelect={handleVideoSelect}
          />
          <MiniPlayer
            video={currentVideo}
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onClose={handleCloseMiniPlayer}
            onRestore={handleRestorePlayer}
          />
        </>
      )}
    </div>
  );
}

export default App;
