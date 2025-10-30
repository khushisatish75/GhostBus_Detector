import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet - using CDN URLs
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom bus icons with better styling
const createBusIcon = (isGhost = false) => {
  const iconSize = isGhost ? [40, 40] : [32, 32];
  const iconAnchor = isGhost ? [20, 20] : [16, 16];
  
  return L.divIcon({
    className: `custom-bus-icon ${isGhost ? 'ghost' : 'active'}`,
    html: isGhost ? '👻' : '🚌',
    iconSize,
    iconAnchor,
  });
};

const MapView = ({ searchQuery, filterType, onCountsUpdate }) => {
  const [buses, setBuses] = useState([]);
  const [ghostBuses, setGhostBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredBuses, setFilteredBuses] = useState([]);

  // Atlanta coordinates (default center)
  const defaultCenter = [33.7490, -84.3880];

  // Set sample data immediately
  useEffect(() => {
    const sampleBuses = [
      {
        id: 'BUS001',
        latitude: 33.7490,
        longitude: -84.3880,
        route_id: 'ROUTE1',
        speed: 25.0
      },
      {
        id: 'BUS002',
        latitude: 33.7500,
        longitude: -84.3890,
        route_id: 'ROUTE2',
        speed: 30.0
      },
      {
        id: 'BUS003',
        latitude: 33.7510,
        longitude: -84.3870,
        route_id: 'ROUTE1',
        speed: 20.0
      },
      {
        id: 'BUS004',
        latitude: 33.7520,
        longitude: -84.3860,
        route_id: 'ROUTE3',
        speed: 35.0
      },
      {
        id: 'BUS005',
        latitude: 33.7530,
        longitude: -84.3850,
        route_id: 'ROUTE2',
        speed: 28.0
      },
      {
        id: 'BUS006',
        latitude: 33.7540,
        longitude: -84.3840,
        route_id: 'ROUTE1',
        speed: 22.0
      },
      {
        id: 'BUS007',
        latitude: 33.7550,
        longitude: -84.3830,
        route_id: 'ROUTE4',
        speed: 27.0
      },
      {
        id: 'BUS008',
        latitude: 33.7560,
        longitude: -84.3820,
        route_id: 'ROUTE5',
        speed: 31.0
      }
    ];

    const sampleGhostBuses = [
      {
        id: 'GHOST001',
        latitude: 33.7570,
        longitude: -84.3810,
        route_id: 'ROUTE6',
        speed: 45.0,
        reasons: ['Speed violation detected', 'Route deviation']
      },
      {
        id: 'GHOST002',
        latitude: 33.7580,
        longitude: -84.3800,
        route_id: 'ROUTE7',
        speed: 52.0,
        reasons: ['Excessive speed', 'Unusual movement pattern']
      },
      {
        id: 'GHOST003',
        latitude: 33.7590,
        longitude: -84.3790,
        route_id: 'ROUTE8',
        speed: 48.0,
        reasons: ['Teleportation detected', 'Stuck position']
      }
    ];

    // Set sample data as fallback
    setBuses(sampleBuses);
    setGhostBuses(sampleGhostBuses);
    setLoading(false);
    
    // Try to fetch real data from backend
  }, []);

  const fetchBuses = async () => {
    try {
      const response = await fetch('http://localhost:8000/buses');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data && data.length > 0) {
        setBuses(data);
        setError(null);
      } else {
        console.log('Backend returned empty bus data, keeping sample data');
      }
    } catch (err) {
      console.error('Error fetching buses from backend:', err);
      console.log('Keeping sample bus data for development');
    }
  };

  const fetchGhostBuses = async () => {
    try {
      const response = await fetch('http://localhost:8000/ghost-buses');
      if (response.ok) {
        const data = await response.json();
        if (data && data.length > 0) {
          setGhostBuses(data);
        } else {
          console.log('Backend returned empty ghost bus data, keeping sample data');
        }
      } else {
        console.log('Ghost buses endpoint not available, keeping sample data');
      }
    } catch (err) {
      console.error('Error fetching ghost buses from backend:', err);
      console.log('Keeping sample ghost bus data for development');
    }
  };

  // Filter and search buses
  useEffect(() => {
    let filtered = [];
    
    // Apply filter
    if (filterType === 'active') {
      filtered = buses.filter(bus => !ghostBuses.some(ghost => ghost.id === bus.id));
    } else if (filterType === 'ghost') {
      filtered = ghostBuses;
    } else {
      // Show all buses (both regular and ghost)
      filtered = [...buses, ...ghostBuses];
    }
    
    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(bus => 
        bus.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bus.route_id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredBuses(filtered);
  }, [buses, ghostBuses, filterType, searchQuery]);

  // Update parent component with counts
  useEffect(() => {
    if (onCountsUpdate) {
      onCountsUpdate(buses.length, ghostBuses.length);
    }
  }, [buses.length, ghostBuses.length, onCountsUpdate]);

  useEffect(() => {
    // Use a timeout to avoid blocking the render
    const timer = setTimeout(() => {
      fetchBuses();
      fetchGhostBuses();
    }, 100);
    
    // Refresh data every 15 seconds
    const interval = setInterval(() => {
      fetchBuses();
      fetchGhostBuses();
    }, 15000);
    
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <motion.div 
        className="loading-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="loading-spinner"></div>
        <p>Loading bus data...</p>
      </motion.div>
    );
  }

  return (
    <div className="map-view-container">
      {error && (
        <motion.div 
          className="error-banner"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          ⚠️ {error}
        </motion.div>
      )}
      
      <MapContainer
        center={defaultCenter}
        zoom={13}
        style={{ 
          height: '100%', 
          width: '100%'
        }}
        className="leaflet-map"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* Regular buses */}
        <AnimatePresence>
          {buses
            .filter(bus => !ghostBuses.some(ghost => ghost.id === bus.id))
            .filter(bus => bus.latitude && bus.longitude && !isNaN(bus.latitude) && !isNaN(bus.longitude))
            .map((bus) => (
            <motion.div
              key={bus.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Marker
                position={[bus.latitude, bus.longitude]}
                icon={createBusIcon(false)}
              >
                <Popup>
                  <div className="bus-popup">
                    <h4>🚌 Bus {bus.id}</h4>
                    <p><strong>Route:</strong> {bus.route_id}</p>
                    <p><strong>Speed:</strong> {bus.speed} km/h</p>
                    <p><strong>Position:</strong></p>
                    <p>Lat: {bus.latitude?.toFixed(6) || 'N/A'}</p>
                    <p>Lon: {bus.longitude?.toFixed(6) || 'N/A'}</p>
                    <p><strong>Status:</strong> <span className="status-active">Active</span></p>
                  </div>
                </Popup>
              </Marker>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Ghost buses - displayed on top with special styling */}
        {ghostBuses
          .filter(ghostBus => {
            const isValid = ghostBus.latitude && ghostBus.longitude && !isNaN(ghostBus.latitude) && !isNaN(ghostBus.longitude);
            return isValid;
          })
          .map((ghostBus) => (
            <Marker
              key={`ghost-${ghostBus.id}`}
              position={[ghostBus.latitude, ghostBus.longitude]}
              icon={createBusIcon(true)}
            >
              <Popup>
                <div className="ghost-bus-popup">
                  <h4>👻 Ghost Bus {ghostBus.id}</h4>
                  <p><strong>Route:</strong> {ghostBus.route_id}</p>
                  <p><strong>Speed:</strong> {ghostBus.speed} km/h</p>
                  <p><strong>Position:</strong></p>
                  <p>Lat: {ghostBus.latitude?.toFixed(6) || 'N/A'}</p>
                  <p>Lon: {ghostBus.longitude?.toFixed(6) || 'N/A'}</p>
                  <p><strong>Ghost Reasons:</strong></p>
                  <ul>
                    {ghostBus.reasons?.map((reason, index) => (
                      <li key={index}>⚠️ {reason}</li>
                    )) || ['Speed violation detected']}
                  </ul>
                  <p><strong>Status:</strong> <span className="status-ghost">Ghost Bus</span></p>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
};

export default MapView; 