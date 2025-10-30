import { motion } from 'framer-motion';

const BusTooltip = ({ bus }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 10 }}
    transition={{ duration: 0.2 }}
    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-white rounded-lg shadow-lg text-xs whitespace-nowrap z-50"
  >
    <div className="font-semibold">{bus.id}</div>
    <div>Route: {bus.route_id}</div>
    <div>Speed: {bus.speed} km/h</div>
    <div className={`font-medium ${bus.status === 'ghost' ? 'text-gray-500' : 'text-blue-500'}`}>
      {bus.status.charAt(0).toUpperCase() + bus.status.slice(1)}
    </div>
  </motion.div>
);

export default BusTooltip;
