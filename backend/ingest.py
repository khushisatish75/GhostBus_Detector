import asyncio
import time
import requests
from typing import List, Dict, Any
import logging
from datetime import datetime, timedelta

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class GTFSIngester:
    def __init__(self):
        # Example GTFS-Realtime feed URL (you can replace with actual feed URL)
        self.feed_url = "https://gtfs-rt.itsmarta.com/vehicle-positions"
        self.buses = []
        self.bus_history = {}  # Track bus movement history
        self.ghost_buses = []  # Track detected ghost buses
        
    def fetch_gtfs_feed(self) -> List[Dict[str, Any]]:
        """Fetch GTFS-Realtime feed and parse vehicle positions"""
        try:
            response = requests.get(self.feed_url, timeout=10)
            if response.status_code == 200:
                # For now, return sample data since we don't have protobuf parsing
                # In a real implementation, you'd parse the GTFS-Realtime data here
                logger.info("GTFS feed fetched successfully, using sample data")
                return self._get_sample_data()
            else:
                logger.error(f"Failed to fetch GTFS feed: {response.status_code}")
                return self._get_sample_data()
                    
        except Exception as e:
            logger.error(f"Error fetching GTFS feed: {e}")
            # Return sample data for development/testing
            return self._get_sample_data()
    
    def _get_sample_data(self) -> List[Dict[str, Any]]:
        """Return sample bus data for development/testing"""
        current_time = int(time.time())
        
        # Create more realistic data with some movement - ONLY ACTIVE BUSES
        return [
            # Regular buses with realistic movement
            {
                'id': 'BUS001',
                'latitude': 33.7490 + (current_time % 100) * 0.0001,  # Slight movement
                'longitude': -84.3880 + (current_time % 100) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE1',
                'speed': 25.0
            },
            {
                'id': 'BUS002',
                'latitude': 33.7500 + (current_time % 120) * 0.0001,  # Slight movement
                'longitude': -84.3890 + (current_time % 120) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE2',
                'speed': 30.0
            },
            {
                'id': 'BUS003',
                'latitude': 33.7510 + (current_time % 80) * 0.0001,   # Slight movement
                'longitude': -84.3870 + (current_time % 80) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE1',
                'speed': 20.0
            },
            {
                'id': 'BUS004',
                'latitude': 33.7520 + (current_time % 90) * 0.0001,   # Slight movement
                'longitude': -84.3860 + (current_time % 90) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE3',
                'speed': 35.0
            },
            {
                'id': 'BUS005',
                'latitude': 33.7530 + (current_time % 70) * 0.0001,   # Slight movement
                'longitude': -84.3850 + (current_time % 70) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE2',
                'speed': 28.0
            },
            {
                'id': 'BUS006',
                'latitude': 33.7540 + (current_time % 85) * 0.0001,   # Slight movement
                'longitude': -84.3840 + (current_time % 85) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE1',
                'speed': 22.0
            },
            {
                'id': 'BUS007',
                'latitude': 33.7550 + (current_time % 95) * 0.0001,   # Slight movement
                'longitude': -84.3830 + (current_time % 95) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE4',
                'speed': 27.0
            },
            {
                'id': 'BUS008',
                'latitude': 33.7560 + (current_time % 110) * 0.0001,  # Slight movement
                'longitude': -84.3820 + (current_time % 110) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE5',
                'speed': 31.0
            }
        ]
    
    def _get_sample_ghost_buses(self) -> List[Dict[str, Any]]:
        """Return sample ghost bus data for development/testing"""
        current_time = int(time.time())
        
        # Create sample ghost buses
        return [
            {
                'id': 'GHOST001',
                'latitude': 33.7570,  # Fixed position
                'longitude': -84.3810, # Fixed position
                'timestamp': current_time,
                'route_id': 'ROUTE6',
                'speed': 0.0,  # Stationary
                'reasons': ['Stuck in same position for 3+ updates']
            },
            {
                'id': 'GHOST002',
                'latitude': 33.7580 + (current_time % 50) * 0.0001,
                'longitude': -84.3800 + (current_time % 50) * 0.0001,
                'timestamp': current_time,
                'route_id': 'ROUTE7',
                'speed': 150.0,  # Unrealistic speed - will trigger detection
                'reasons': ['Unrealistic speed: 150.0 km/h']
            },
            {
                'id': 'GHOST003',
                'latitude': 33.7590,  # Fixed position
                'longitude': -84.3790, # Fixed position
                'timestamp': current_time,
                'route_id': 'ROUTE8',
                'speed': 0.0,  # Stationary
                'reasons': ['Stuck in same position for 3+ updates']
            }
        ]
    
    async def start_ingestion(self):
        """Start continuous GTFS data ingestion"""
        logger.info("Starting GTFS data ingestion...")
        
        while True:
            try:
                buses = self.fetch_gtfs_feed()
                self.buses = buses
                
                # For development, use sample ghost buses
                sample_ghost_buses = self._get_sample_ghost_buses()
                self.ghost_buses = sample_ghost_buses
                
                # Also run detection on regular buses (for future real data)
                detected_ghost_buses = self.detect_ghost_buses(buses)
                
                logger.info(f"Updated bus positions: {len(buses)} active buses")
                logger.info(f"Sample ghost buses: {len(sample_ghost_buses)} ghost buses")
                if detected_ghost_buses:
                    logger.warning(f"Detected {len(detected_ghost_buses)} additional ghost buses from real data!")
                
                # Print first few buses for debugging
                for i, bus in enumerate(buses[:3]):
                    logger.info(f"Active Bus {bus['id']}: Lat {bus['latitude']:.6f}, Lon {bus['longitude']:.6f}")
                
                # Print ghost buses for debugging
                for i, ghost_bus in enumerate(sample_ghost_buses):
                    logger.info(f"Ghost Bus {ghost_bus['id']}: Lat {ghost_bus['latitude']:.6f}, Lon {ghost_bus['longitude']:.6f}")
                
                # Wait 15 seconds before next fetch
                await asyncio.sleep(15)
                
            except Exception as e:
                logger.error(f"Error in ingestion loop: {e}")
                await asyncio.sleep(15)
    
    def get_current_buses(self) -> List[Dict[str, Any]]:
        """Get current bus positions"""
        return self.buses.copy()
    
    def get_ghost_buses(self) -> List[Dict[str, Any]]:
        """Get detected ghost buses"""
        return self.ghost_buses.copy()
    
    async def cleanup(self):
        """Cleanup resources"""
        pass

    def detect_ghost_buses(self, current_buses: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Detect potential ghost buses based on movement patterns"""
        current_time = time.time()
        ghost_buses = []
        
        for bus in current_buses:
            bus_id = bus['id']
            
            if bus_id not in self.bus_history:
                # First time seeing this bus - initialize history
                self.bus_history[bus_id] = {
                    'positions': [(bus['latitude'], bus['longitude'], current_time)],
                    'last_update': current_time,
                    'total_distance': 0.0,
                    'suspicious_count': 0,
                    'first_seen': current_time
                }
                continue
            
            history = self.bus_history[bus_id]
            last_pos = history['positions'][-1] if history['positions'] else None
            
            if last_pos:
                # Calculate distance moved
                import math
                lat1, lon1, _ = last_pos
                lat2, lon2 = bus['latitude'], bus['longitude']
                
                # Haversine formula for distance calculation
                R = 6371  # Earth's radius in km
                dlat = math.radians(lat2 - lat1)
                dlon = math.radians(lon2 - lon1)
                a = math.sin(dlat/2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon/2)**2
                c = 2 * math.asin(math.sqrt(a))
                distance = R * c
                
                history['total_distance'] += distance
                history['positions'].append((bus['latitude'], bus['longitude'], current_time))
                
                # Keep only last 10 positions for memory efficiency
                if len(history['positions']) > 10:
                    history['positions'] = history['positions'][-10:]
                
                # Ghost bus detection criteria - more realistic thresholds
                is_ghost = False
                ghost_reasons = []
                
                # 0. Sample ghost buses (always detected for development)
                if bus['id'].startswith('GHOST'):
                    is_ghost = True
                    ghost_reasons.append("Sample ghost bus for development")
                
                # 1. Unrealistic speed (over 100 km/h - immediate detection)
                elif bus['speed'] > 100:
                    is_ghost = True
                    ghost_reasons.append(f"Unrealistic speed: {bus['speed']} km/h")
                
                # 2. For other criteria, need at least 2 updates
                if len(history['positions']) >= 2:
                    time_since_last = current_time - last_pos[2]
                    
                    # 3. No movement for more than 2 minutes (less strict)
                    if time_since_last > 120 and distance < 0.01:  # 2 minutes, less than 10m movement
                        is_ghost = True
                        ghost_reasons.append("No movement for 2+ minutes")
                    
                    # 4. Sudden teleportation (moved more than 1km in 15 seconds - less strict)
                    if time_since_last < 15 and distance > 1.0:
                        is_ghost = True
                        ghost_reasons.append(f"Sudden teleportation: {distance:.2f}km in {time_since_last}s")
                    
                    # 5. Stuck in same position for multiple updates (at least 3 updates - less strict)
                    if len(history['positions']) >= 3:
                        recent_positions = history['positions'][-3:]
                        if all(abs(pos[0] - recent_positions[0][0]) < 0.0001 and 
                               abs(pos[1] - recent_positions[0][1]) < 0.0001 for pos in recent_positions):
                            is_ghost = True
                            ghost_reasons.append("Stuck in same position for 3+ updates")
                
                # 6. Flag as ghost bus immediately (no suspicious count requirement)
                if is_ghost:
                    history['suspicious_count'] += 1
                    ghost_bus_info = {
                        'id': bus_id,
                        'current_position': [bus['latitude'], bus['longitude']],
                        'route_id': bus['route_id'],
                        'speed': bus['speed'],
                        'timestamp': current_time,
                        'reasons': ghost_reasons,
                        'suspicious_count': history['suspicious_count'],
                        'total_distance': round(history['total_distance'], 2),
                        'last_movement': time_since_last if len(history['positions']) >= 2 else 0
                    }
                    ghost_buses.append(ghost_bus_info)
                    logger.warning(f"Ghost bus detected: {bus_id} - {', '.join(ghost_reasons)}")
                else:
                    # Debug logging for regular buses
                    if bus_id.startswith('GHOST'):
                        logger.info(f"Bus {bus_id} - Speed: {bus['speed']} km/h, Positions: {len(history['positions'])}")
            
            history['last_update'] = current_time
        
        self.ghost_buses = ghost_buses
        return ghost_buses

# Global ingester instance
ingester = GTFSIngester()

async def start_background_ingestion():
    """Start background ingestion task"""
    await ingester.start_ingestion()

def get_buses() -> List[Dict[str, Any]]:
    """Get current bus positions (for use in FastAPI endpoints)"""
    return ingester.get_current_buses()

def get_ghost_buses() -> List[Dict[str, Any]]:
    """Get detected ghost buses (for use in FastAPI endpoints)"""
    ghost_buses = ingester.get_ghost_buses()
    
    # If no ghost buses are available yet (ingestion loop hasn't run), return sample data
    if not ghost_buses:
        logger.info("No ghost buses available yet, returning sample ghost buses")
        sample_ghost_buses = ingester._get_sample_ghost_buses()
        ingester.ghost_buses = sample_ghost_buses
        return sample_ghost_buses
    
    return ghost_buses
