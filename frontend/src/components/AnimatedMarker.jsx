import React, { useEffect, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";
import "./ghost-glow.css";

export default function AnimatedMarker({ bus }) {
  // Ensure position is valid before rendering
  const isValidPosition = bus?.position?.length === 2 && 
                        !isNaN(bus.position[0]) && 
                        !isNaN(bus.position[1]);
  
  const [position, setPosition] = useState(isValidPosition ? bus.position : null);

  // Smooth position interpolation
  useEffect(() => {
    if (!isValidPosition) return;
    
    const interval = setInterval(() => {
      setPosition((prev) => {
        if (!prev || !bus?.position) return prev;
        return [
          prev[0] + (bus.position[0] - prev[0]) * 0.2,
          prev[1] + (bus.position[1] - prev[1]) * 0.2,
        ];
      });
    }, 100);
    return () => clearInterval(interval);
  }, [bus.position, isValidPosition]);

  // Don't render if position is invalid
  if (!isValidPosition || !position) return null;

  // Create custom icon
  const icon = L.divIcon({
    className: `flex items-center justify-center ${
      bus.type === "ghost" ? "ghost-glow" : ""
    }`,
    html: `<div class="w-4 h-4 rounded-full ${
      bus.type === "ghost" ? "bg-purple-500" : "bg-blue-500"
    }"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8]
  });

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Marker position={position} icon={icon}>
        <Popup>
          <div className="text-sm">
            <strong>Bus ID:</strong> {bus.id}
            <br />
            <strong>Type:</strong> {bus.type}
          </div>
        </Popup>
      </Marker>
    </motion.div>
  );
}
