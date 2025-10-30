// Utility functions for bus simulation
export const initializeBuses = (count = 15) => {
  return Array.from({ length: count }, (_, i) => {
    const lat = 12.9 + Math.random() * 0.3; // 12.9-13.2
    const lng = 77.1 + Math.random() * 0.5; // 77.1-77.6
    return {
      id: `BUS${String(i + 1).padStart(3, '0')}`,
      position: [lat, lng],
      latitude: lat, // Keep for backward compatibility
      longitude: lng, // Keep for backward compatibility
      routeId: `ROUTE${Math.floor(Math.random() * 8) + 1}`,
      speed: Math.floor(Math.random() * 41) + 20, // 20-60
      status: Math.random() < 0.2 ? 'ghost' : 'active',
      type: Math.random() < 0.2 ? 'ghost' : 'active',
    };
  });
};

export const updateBuses = (buses) => {
  return buses.map(bus => {
    const drift = 0.001 * (Math.random() * 2 - 1) * 0.5; // Smaller, smoother drift
    const lat = Math.min(13.2, Math.max(12.9, bus.latitude + drift));
    const lng = Math.min(77.6, Math.max(77.1, bus.longitude + drift));
    
    return {
      ...bus,
      position: [lat, lng],
      latitude: lat, // Keep for backward compatibility
      longitude: lng, // Keep for backward compatibility
    };
  });
};
