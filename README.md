# Video Player Application

A mobile-first video player application built with React, TypeScript, and Tailwind CSS. Features a YouTube-like interface with smooth playback, gesture-based interactions, and a Picture-in-App mini-player.

## Features

### Core Features
- **Home Page Video Feed**: Scrollable list of videos grouped by category
- **Full-Page Video Player**: Custom controls with play/pause, skip forward/backward, and seek bar
- **In-Player Video List**: Swipe up to reveal related videos from the same category
- **Picture-in-App Mini-Player**: Drag down to minimize video to bottom dock
- **Responsive Design**: Mobile-first design that works seamlessly on all devices

### Interactive Elements
- **Video Cards**: Thumbnail, title, duration, and category badge
- **Smooth Transitions**: Fluid animations between list view and player view
- **Touch Gestures**: Drag-to-minimize, swipe gestures for video list
- **Auto-play**: Videos start playing immediately when selected
- **Video Switching**: Instant video switching from the in-player list

### Technical Features
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Modern utility-first styling
- **Component Architecture**: Clean, maintainable code structure
- **State Management**: Efficient React state management
- **Performance**: Optimized for 60fps animations

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd video-player-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
src/
├── components/
│   ├── VideoCard.tsx      # Individual video card component
│   ├── VideoFeed.tsx      # Main video feed with categories
│   ├── VideoPlayer.tsx    # Full-page video player
│   └── MiniPlayer.tsx     # Picture-in-App mini player
├── data/
│   └── videos.ts          # Video dataset
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.tsx                # Main application component
└── index.css              # Global styles with Tailwind
```

## Usage

1. **Browse Videos**: Scroll through the home feed to see videos organized by category
2. **Play Video**: Click on any video card to open the full-screen player
3. **Control Playback**: Use the custom controls to play/pause, skip forward/backward
4. **Related Videos**: Click "Show Related Videos" to see more videos from the same category
5. **Mini Player**: Drag the video down to minimize it to the bottom mini-player
6. **Restore Video**: Click the mini-player or restore button to go back to full-screen

## Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Create React App**: Development and build tooling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
