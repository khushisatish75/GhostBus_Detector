import asyncio
import aiohttp
import time
from typing import List, Dict, Any
from gtfs_realtime_bindings import gtfs_realtime_pb2
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class GTFSIngester:
    def __init__(self):
        # Example GTFS-Realtime feed URL (you can replace with actual feed URL)
        self.feed_url = "https://gtfs-rt.itsmarta.com/vehicle-positions"
        self.buses = []
        self.session = None
        
    async def fetch_gtfs_feed(self) -> List[Dict[str, Any]]:
        """Fetch GTFS-Realtime feed and parse vehicle positions"""
        try:
            if not self.session:
                self.session = aiohttp.ClientSession()
                
            async with self.session.get(self.feed_url) as response:
                if response.status == 200:
                    data = await response.read()
                    feed = gtfs_realtime_pb2.FeedMessage()
                    feed.ParseFromString(data)
                    
                    buses = []
                    for entity in feed.entity:
                        if entity.HasField('vehicle'):
                            vehicle = entity.vehicle
                            if vehicle.HasField('position'):
                                bus_data = {
                                    'id': vehicle.vehicle.id,
                                    'latitude': vehicle.position.latitude,
                                    'longitude': vehicle.position.longitude,
                                    'timestamp': vehicle.timestamp,
                                    'route_id': getattr(vehicle.trip, 'route_id', 'Unknown'),
                                    'speed': getattr(vehicle.position, 'speed', 0)
                                }
                                buses.append(bus_data)
                                
                                # Print first few buses for debugging
                                if len(buses) <= 5:
                                    logger.info(f"Bus {bus_data['id']}: Lat {bus_data['latitude']:.6f}, Lon {bus_data['longitude']:.6f}")
                    
                    return buses
                else:
                    logger.error(f"Failed to fetch GTFS feed: {response.status}")
                    return []
                    
        except Exception as e:
            logger.error(f"Error fetching GTFS feed: {e}")
            # Return sample data for development/testing
            return self._get_sample_data()
    
    def _get_sample_data(self) -> List[Dict[str, Any]]:
        """Return sample bus data for development/testing"""
        return [
            {
                'id': 'BUS001',
                'latitude': 33.7490,
                'longitude': -84.3880,
                'timestamp': int(time.time()),
                'route_id': 'ROUTE1',
                'speed': 25.0
            },
            {
                'id': 'BUS002',
                'latitude': 33.7500,
                'longitude': -84.3890,
                'timestamp': int(time.time()),
                'route_id': 'ROUTE2',
                'speed': 30.0
            },
            {
                'id': 'BUS003',
                'latitude': 33.7510,
                'longitude': -84.3870,
                'timestamp': int(time.time()),
                'route_id': 'ROUTE1',
                'speed': 20.0
            }
        ]
    
    async def start_ingestion(self):
        """Start continuous GTFS data ingestion"""
        logger.info("Starting GTFS data ingestion...")
        
        while True:
            try:
                buses = await self.fetch_gtfs_feed()
                self.buses = buses
                logger.info(f"Updated bus positions: {len(buses)} buses")
                
                # Wait 15 seconds before next fetch
                await asyncio.sleep(15)
                
            except Exception as e:
                logger.error(f"Error in ingestion loop: {e}")
                await asyncio.sleep(15)
    
    def get_current_buses(self) -> List[Dict[str, Any]]:
        """Get current bus positions"""
        return self.buses.copy()
    
    async def cleanup(self):
        """Cleanup resources"""
        if self.session:
            await self.session.close()

# Global ingester instance
ingester = GTFSIngester()

async def start_background_ingestion():
    """Start background ingestion task"""
    await ingester.start_ingestion()

def get_buses() -> List[Dict[str, Any]]:
    """Get current bus positions (for use in FastAPI endpoints)"""
    return ingester.get_current_buses() 