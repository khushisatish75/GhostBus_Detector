const BusLegend = () => (
  <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-md p-3 z-[1000] text-sm">
    <div className="flex flex-col space-y-2">
      <div className="flex items-center space-x-2">
        <span className="text-2xl">🚌</span>
        <span className="text-blue-600 font-medium">Active Bus</span>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-2xl">👻</span>
        <span className="text-gray-500 font-medium">Ghost Bus</span>
      </div>
    </div>
  </div>
);

export default BusLegend;
