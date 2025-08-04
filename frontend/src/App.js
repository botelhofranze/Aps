import React, { useState } from 'react';
import './App.css';
import { Header, Sidebar, MainContent, VideoPlayer } from './components';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeView, setActiveView] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
  };

  const handleBackToHome = () => {
    setSelectedVideo(null);
    setActiveView('home');
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {selectedVideo ? (
        <VideoPlayer 
          video={selectedVideo} 
          darkMode={darkMode}
          onBack={handleBackToHome}
        />
      ) : (
        <>
          <Header 
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <Sidebar 
            darkMode={darkMode}
            activeView={activeView}
            setActiveView={setActiveView}
          />
          <MainContent 
            darkMode={darkMode}
            activeView={activeView}
            onVideoClick={handleVideoClick}
            searchQuery={searchQuery}
          />
        </>
      )}
    </div>
  );
}

export default App;