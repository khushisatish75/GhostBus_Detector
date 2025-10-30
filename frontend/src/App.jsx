import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Search, Filter, Bus, Ghost, Menu, X } from 'lucide-react';
import MapView from './components/MapView';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activeBusCount, setActiveBusCount] = useState(8);
  const [ghostBusCount, setGhostBusCount] = useState(3);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`App ${isDarkMode ? 'dark' : ''}`}>
      {/* Animated Background */}
      <div className="animated-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="particles"></div>
      </div>

      {/* Sticky Top Navbar */}
      <motion.nav 
        className="sticky-nav"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="nav-content">
          <div className="nav-left">
            <motion.button
              className="sidebar-toggle mobile-only"
              onClick={toggleSidebar}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {isSidebarOpen ? <X /> : <Menu />}
            </motion.button>
            
            <motion.div 
              className="nav-title"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Bus className="nav-icon" />
              <h1>Ghost Bus Detector</h1>
              <Ghost className="nav-icon ghost-icon" />
            </motion.div>
          </div>
          
          <div className="nav-controls">
            <motion.button
              className="theme-toggle"
              onClick={toggleDarkMode}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {isDarkMode ? <Sun /> : <Moon />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Unified Dashboard Container - Split Screen */}
      <div
        className="unified-dashboard"
        style={{
          display: "grid",
          gridTemplateColumns: isSidebarOpen ? "320px auto" : "1fr",
          height: "100vh",
          width: "100vw"
        }}
      >
        {/* Left Sidebar - Stats & Controls */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.aside 
              className="dashboard-sidebar"
              style={{
                width: "320px",
                height: "100vh",
                overflowY: "auto"
              }}
              initial={{ x: -350, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -350, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {/* Stats Cards */}
              <section className="stats-section">
                <h2 className="section-title">Live Statistics</h2>
                <div className="stats-grid">
                  {/* Active Buses Card */}
                  <motion.div 
                    className="stat-card active-buses"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="stat-icon">
                      <Bus className="w-8 h-8" />
                    </div>
                    <div className="stat-content">
                      <h3>Active Buses</h3>
                      <motion.div 
                        className="stat-number"
                        key={activeBusCount}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {activeBusCount}
                      </motion.div>
                      <p className="stat-description">Currently tracking</p>
                    </div>
                    <div className="pulse-ring"></div>
                  </motion.div>

                  {/* Ghost Buses Card */}
                  <motion.div 
                    className="stat-card ghost-buses"
                    whileHover={{ scale: 1.05, y: -5 }}
                    animate={ghostBusCount > 0 ? 
                      { 
                        x: [0, -8, 8, -8, 0],
                        scale: [1, 1.1, 1.1, 1.1, 1]
                      } : {}}
                    transition={{ 
                      duration: 1.0, 
                      repeat: Infinity, 
                      repeatDelay: 1,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="stat-icon">
                      <Ghost className="w-8 h-8" />
                    </div>
                    <div className="stat-content">
                      <h3>Ghost Buses</h3>
                      <motion.div 
                        className="stat-number"
                        key={ghostBusCount}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        {ghostBusCount}
                      </motion.div>
                      <p className="stat-description">Suspicious activity detected</p>
                    </div>
                    <div className="ghost-glow"></div>
                  </motion.div>
                </div>
              </section>

              {/* Controls Section */}
              <section className="controls-section">
                <h2 className="section-title">Controls</h2>
                <div className="controls-grid">
                  {/* Search Bar */}
                  <div className="search-container">
                    <Search className="search-icon" />
                    <input
                      type="text"
                      placeholder="Search buses by ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="search-input"
                    />
                  </div>

                  {/* Filter Dropdown */}
                  <div className="filter-container">
                    <Filter className="filter-icon" />
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="filter-select"
                    >
                      <option value="all">All Buses</option>
                      <option value="active">Active Only</option>
                      <option value="ghost">Ghost Only</option>
                    </select>
                  </div>


                </div>
              </section>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Right Side - Map Placeholder */}
        <motion.main 
          className="dashboard-main"
          style={{
            width: "100%",
            height: "100vh",
            minWidth: 0
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="map-container" style={{ width: "100%", height: "100%" }}>
            <MapView 
              searchQuery={searchQuery}
              filterType={filterType}
              onCountsUpdate={(active, ghost) => {
                setActiveBusCount(active);
                setGhostBusCount(ghost);
              }}
            />
          </div>
        </motion.main>
      </div>
    </div>
  );
}

export default App; 