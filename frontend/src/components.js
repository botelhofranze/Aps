import React, { useState, useRef, useEffect } from 'react';

// Mock data for videos
const mockVideos = [
  {
    id: 1,
    title: "iPhone 15 Pro Max Review - Game Changer or Overpriced?",
    channel: "TechReview Pro",
    views: "2.5M",
    timestamp: "2 days ago",
    duration: "12:34",
    thumbnail: "https://images.unsplash.com/photo-1609177337543-1eb5d21bdd32",
    avatar: "https://images.unsplash.com/photo-1636971828014-0f3493cba88a",
    description: "In-depth review of Apple's latest flagship phone with camera tests, performance benchmarks, and real-world usage scenarios.",
    likes: "125K",
    subscribers: "3.2M"
  },
  {
    id: 2,
    title: "Epic Gaming Setup Tour 2025 - $15,000 Battle Station!",
    channel: "Gaming Guru",
    views: "1.8M",
    timestamp: "5 days ago",
    duration: "15:22",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e",
    avatar: "https://images.unsplash.com/photo-1664277497095-424e085175e8",
    description: "Complete tour of my ultimate gaming setup with RGB lighting, custom water cooling, and triple monitor configuration.",
    likes: "89K",
    subscribers: "2.8M"
  },
  {
    id: 3,
    title: "Behind the Scenes: Music Video Production",
    channel: "Music Masters",
    views: "945K",
    timestamp: "1 week ago",
    duration: "8:47",
    thumbnail: "https://images.unsplash.com/photo-1490971512195-3385e8e72ab4",
    avatar: "https://images.unsplash.com/photo-1630797160666-38e8c5ba44c1",
    description: "Exclusive behind-the-scenes footage of our latest music video shoot with professional cameras and lighting.",
    likes: "67K",
    subscribers: "1.9M"
  },
  {
    id: 4,
    title: "Perfect Pasta - Italian Cooking Masterclass",
    channel: "Chef's Kitchen",
    views: "3.1M",
    timestamp: "3 days ago",
    duration: "18:15",
    thumbnail: "https://images.unsplash.com/photo-1528712306091-ed0763094c98",
    avatar: "https://images.unsplash.com/photo-1514986888952-8cd320577b68",
    description: "Learn to make authentic Italian pasta from scratch with traditional techniques passed down through generations.",
    likes: "198K",
    subscribers: "4.1M"
  },
  {
    id: 5,
    title: "Hawaii Travel Vlog - Hidden Gems You Need to Visit!",
    channel: "Wanderlust Diaries",
    views: "2.2M",
    timestamp: "1 week ago",
    duration: "22:08",
    thumbnail: "https://images.unsplash.com/photo-1489395131208-596c1ecb2a39",
    avatar: "https://images.unsplash.com/photo-1587656107490-098cfbac52fb",
    description: "Exploring the most beautiful and secret spots in Hawaii that most tourists never discover.",
    likes: "156K",
    subscribers: "2.7M"
  },
  {
    id: 6,
    title: "Full Body Workout - No Equipment Needed!",
    channel: "FitLife Today",
    views: "4.8M",
    timestamp: "4 days ago",
    duration: "25:30",
    thumbnail: "https://images.unsplash.com/photo-1618688862225-ac941a9da58f",
    avatar: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e",
    description: "Complete 25-minute full body workout you can do anywhere. Perfect for beginners and advanced fitness enthusiasts.",
    likes: "284K",
    subscribers: "5.6M"
  },
  {
    id: 7,
    title: "The Science of Learning - How Your Brain Actually Works",
    channel: "Knowledge Hub",
    views: "1.3M",
    timestamp: "6 days ago",
    duration: "16:42",
    thumbnail: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6",
    avatar: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
    description: "Fascinating insights into how your brain processes and retains information, backed by latest neuroscience research.",
    likes: "92K",
    subscribers: "1.8M"
  },
  {
    id: 8,
    title: "Stand-Up Comedy Night - Best Moments Compilation",
    channel: "Comedy Central",
    views: "6.7M",
    timestamp: "2 weeks ago",
    duration: "31:45",
    thumbnail: "https://images.unsplash.com/photo-1527224857830-43a7acc85260",
    avatar: "https://images.unsplash.com/photo-1516280440614-37939bbacd81",
    description: "Hilarious compilation of the best moments from our recent stand-up comedy night featuring top comedians.",
    likes: "456K",
    subscribers: "8.2M"
  }
];

// Header Component
export const Header = ({ darkMode, setDarkMode, searchQuery, setSearchQuery }) => {
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setShowSearchResults(true);
    // In a real app, this would trigger search functionality
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${darkMode ? 'bg-gray-900' : 'bg-white'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
      <div className="flex items-center justify-between px-4 py-2">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 rounded-full hover:${darkMode ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
          >
            <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-gray-900'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center space-x-1">
            <svg className="w-8 h-8 text-red-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>YouTube</span>
          </div>
        </div>

        {/* Center section - Search */}
        <div className="flex-1 max-w-2xl mx-4">
          <form onSubmit={handleSearch} className="flex">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className={`w-full px-4 py-2 border ${darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            <button
              type="submit"
              className={`px-6 py-2 ${darkMode ? 'bg-gray-700 hover:bg-gray-600 border-gray-600' : 'bg-gray-50 hover:bg-gray-100 border-gray-300'} border border-l-0 rounded-r-full transition-colors`}
            >
              <svg className={`w-5 h-5 ${darkMode ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full hover:${darkMode ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
          >
            {darkMode ? (
              <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
              </svg>
            ) : (
              <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"/>
              </svg>
            )}
          </button>
          <button className={`p-2 rounded-full hover:${darkMode ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
            <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button className={`p-2 rounded-full hover:${darkMode ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}>
            <svg className={`w-6 h-6 ${darkMode ? 'text-white' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5l-5-5h5v-4a6 6 0 00-6-6H4M3 7h2l5-5 5 5H8v4a6 6 0 006 6h1" />
            </svg>
          </button>
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            U
          </div>
        </div>
      </div>
    </header>
  );
};

// Sidebar Component
export const Sidebar = ({ darkMode, activeView, setActiveView }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z' },
    { id: 'trending', label: 'Trending', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    { id: 'subscriptions', label: 'Subscriptions', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'library', label: 'Library', icon: 'M19 11H5m14-7H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z' },
    { id: 'history', label: 'History', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'watchLater', label: 'Watch Later', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'likedVideos', label: 'Liked Videos', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' }
  ];

  return (
    <nav className={`fixed left-0 top-16 w-64 h-full ${darkMode ? 'bg-gray-900' : 'bg-white'} border-r ${darkMode ? 'border-gray-700' : 'border-gray-200'} z-40 overflow-y-auto`}>
      <div className="p-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center space-x-6 px-3 py-2 rounded-lg mb-1 transition-colors ${
              activeView === item.id 
                ? (darkMode ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900')
                : (darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100')
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
            </svg>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
        
        <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} my-4`}></div>
        
        <div className="space-y-2">
          <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'} px-3`}>
            SUBSCRIPTIONS
          </h3>
          {mockVideos.slice(0, 5).map((video) => (
            <div key={video.id} className={`flex items-center space-x-3 px-3 py-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} cursor-pointer`}>
              <img src={video.avatar} alt={video.channel} className="w-6 h-6 rounded-full object-cover" />
              <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} truncate`}>{video.channel}</span>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Video Card Component
export const VideoCard = ({ video, darkMode, onClick }) => {
  return (
    <div 
      onClick={() => onClick(video)}
      className={`cursor-pointer group transition-transform hover:scale-105`}
    >
      <div className="relative">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-48 object-cover rounded-xl"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </div>
      </div>
      
      <div className="flex mt-3 space-x-3">
        <img 
          src={video.avatar} 
          alt={video.channel}
          className="w-9 h-9 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} line-clamp-2 group-hover:text-blue-600 transition-colors`}>
            {video.title}
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
            {video.channel}
          </p>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {video.views} views • {video.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
};

// Video Player Component
export const VideoPlayer = ({ video, darkMode, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const videoRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const relatedVideos = mockVideos.filter(v => v.id !== video.id).slice(0, 10);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Video Section */}
          <div className="flex-1">
            {/* Video Player */}
            <div className="relative bg-black rounded-xl overflow-hidden mb-4">
              <img 
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={togglePlay}
                  className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full transition-colors"
                >
                  {isPlaying ? (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                    </svg>
                  ) : (
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>
              </div>
              <button 
                onClick={onBack}
                className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
            </div>

            {/* Video Info */}
            <div>
              <h1 className={`text-xl lg:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                {video.title}
              </h1>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                <div className="flex items-center space-x-4">
                  <img 
                    src={video.avatar} 
                    alt={video.channel}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {video.channel}
                    </h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {video.subscribers} subscribers
                    </p>
                  </div>
                  <button
                    onClick={() => setSubscribed(!subscribed)}
                    className={`px-6 py-2 rounded-full font-medium transition-colors ${
                      subscribed 
                        ? (darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900')
                        : 'bg-red-600 hover:bg-red-700 text-white'
                    }`}
                  >
                    {subscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className={`flex items-center ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-full`}>
                    <button
                      onClick={() => setLiked(!liked)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-l-full transition-colors ${
                        liked ? 'text-blue-600' : (darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900')
                      }`}
                    >
                      <svg className="w-5 h-5" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      <span>{video.likes}</span>
                    </button>
                    <button className={`px-4 py-2 rounded-r-full transition-colors ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7.5 15h2.25m8.25-9.75H6a2.25 2.25 0 00-2.25 2.25v9.75a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25z" />
                      </svg>
                    </button>
                  </div>
                  <button className={`p-2 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-full transition-colors`}>
                    <svg className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className={`${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-xl p-4`}>
                <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  {video.views} views • {video.timestamp}
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} ${showDescription ? '' : 'line-clamp-3'}`}>
                  {video.description}
                </p>
                <button 
                  onClick={() => setShowDescription(!showDescription)}
                  className={`text-sm font-medium mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'} hover:underline`}
                >
                  {showDescription ? 'Show less' : 'Show more'}
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar with Related Videos */}
          <div className="w-full lg:w-96">
            <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              Up next
            </h3>
            <div className="space-y-3">
              {relatedVideos.map((relatedVideo) => (
                <div 
                  key={relatedVideo.id}
                  className={`flex space-x-3 p-2 rounded-lg cursor-pointer transition-colors ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                >
                  <div className="relative flex-shrink-0">
                    <img 
                      src={relatedVideo.thumbnail} 
                      alt={relatedVideo.title}
                      className="w-40 h-24 object-cover rounded-lg"
                    />
                    <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
                      {relatedVideo.duration}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'} line-clamp-2 text-sm mb-1`}>
                      {relatedVideo.title}
                    </h4>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-1`}>
                      {relatedVideo.channel}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {relatedVideo.views} views • {relatedVideo.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Content Component
export const MainContent = ({ darkMode, activeView, onVideoClick, searchQuery }) => {
  const filteredVideos = searchQuery 
    ? mockVideos.filter(video => 
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channel.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : mockVideos;

  const getViewTitle = () => {
    switch(activeView) {
      case 'trending': return 'Trending';
      case 'subscriptions': return 'Subscriptions';
      case 'library': return 'Library';
      case 'history': return 'History';
      case 'watchLater': return 'Watch Later';
      case 'likedVideos': return 'Liked Videos';
      default: return searchQuery ? `Search results for "${searchQuery}"` : 'Recommended';
    }
  };

  return (
    <main className={`ml-64 mt-16 min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="p-6">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
          {getViewTitle()}
        </h1>
        
        {filteredVideos.length === 0 ? (
          <div className={`text-center py-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-lg">No videos found</p>
            <p className="text-sm">Try adjusting your search terms</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video) => (
              <VideoCard 
                key={video.id} 
                video={video} 
                darkMode={darkMode}
                onClick={onVideoClick}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};