import React, { useState, useRef, useEffect } from 'react';
import { Video, VideoCategory } from '../types';

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

interface VideoPlayerProps {
  video: Video;
  category: VideoCategory;
  onClose: () => void;
  onVideoChange: (video: Video, category: VideoCategory) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  video, 
  category, 
  onClose, 
  onVideoChange 
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showVideoList, setShowVideoList] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartY, setDragStartY] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [player, setPlayer] = useState<any>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  // Extract video ID from YouTube URL
  const getVideoId = (url: string) => {
    const match = url.match(/embed\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : '';
  };

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    // Initialize player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      if (videoContainerRef.current) {
        const newPlayer = new window.YT.Player(videoContainerRef.current, {
          videoId: getVideoId(video.mediaUrl),
          events: {
            onReady: (event: any) => {
              setPlayer(event.target);
              setDuration(event.target.getDuration());
              setIsPlaying(true);
            },
            onStateChange: (event: any) => {
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              }
            }
          }
        });
      }
    };
  }, [video]);

  useEffect(() => {
    if (player) {
      const interval = setInterval(() => {
        setCurrentTime(player.getCurrentTime());
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [player]);

  const handlePlayPause = () => {
    if (player) {
      if (isPlaying) {
        player.pauseVideo();
      } else {
        player.playVideo();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkipForward = () => {
    if (player) {
      const newTime = Math.min(player.getCurrentTime() + 10, duration);
      player.seekTo(newTime, true);
      setCurrentTime(newTime);
    }
  };

  const handleSkipBackward = () => {
    if (player) {
      const newTime = Math.max(player.getCurrentTime() - 10, 0);
      player.seekTo(newTime, true);
      setCurrentTime(newTime);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (player) {
      player.seekTo(newTime, true);
    }
    setCurrentTime(newTime);
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    setDragStartY(clientY);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const offset = clientY - dragStartY;
    setDragOffset(Math.max(0, offset));
  };

  const handleDragEnd = () => {
    if (isDragging && dragOffset > 100) {
      onClose();
    }
    setIsDragging(false);
    setDragOffset(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className={`fixed inset-0 bg-black z-50 ${isDragging ? 'cursor-grabbing' : ''}`}
      style={{ 
        transform: isDragging ? `translateY(${dragOffset}px)` : 'none',
        transition: isDragging ? 'none' : 'transform 0.3s ease-out'
      }}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      <div className="relative h-full flex flex-col">
        <div className="flex-1 relative">
          <div ref={videoContainerRef} className="w-full h-full" />
          
          <button
            onClick={onClose}
            className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bg-black p-4">
          <h3 className="text-white text-lg font-semibold mb-4 line-clamp-2">{video.title}</h3>
          
          <div className="flex items-center justify-center space-x-4 mb-4">
            <button
              onClick={handleSkipBackward}
              className="bg-white bg-opacity-20 text-white p-2 rounded-full hover:bg-opacity-30 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/>
              </svg>
            </button>
            
            <button
              onClick={handlePlayPause}
              className="bg-white bg-opacity-20 text-white p-3 rounded-full hover:bg-opacity-30 transition-colors"
            >
              {isPlaying ? (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </button>
            
            <button
              onClick={handleSkipForward}
              className="bg-white bg-opacity-20 text-white p-2 rounded-full hover:bg-opacity-30 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/>
              </svg>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-white text-sm">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-white text-sm">{formatTime(duration)}</span>
          </div>

          <button
            onClick={() => setShowVideoList(!showVideoList)}
            className="mt-4 text-white text-sm underline hover:no-underline"
          >
            {showVideoList ? 'Hide' : 'Show'} Related Videos
          </button>
        </div>

        {showVideoList && (
          <div className="bg-white h-64 overflow-y-auto animate-slide-up">
            <div className="p-4">
              <h4 className="font-semibold mb-2">More from {category.category.name}</h4>
              {category.contents.map((v) => (
                <div
                  key={v.slug}
                  onClick={() => onVideoChange(v, category)}
                  className="flex items-center p-2 hover:bg-gray-100 cursor-pointer rounded transition-colors"
                >
                  <img src={v.thumbnailUrl} alt={v.title} className="w-20 h-14 object-cover mr-3 rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-2">{v.title}</p>
                    {v.duration && <p className="text-xs text-gray-500">{v.duration}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
