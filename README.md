# Ghost Bus Detector 🚌👻

A real-time bus tracking application that helps identify and monitor both active and "ghost" buses in the Tumkur-Bangalore region.

## Features

- **Real-time Bus Tracking**: Monitor 250-350 buses simultaneously
- **Ghost Bus Detection**: Identify inactive or irregularly behaving buses
- **Interactive Map**: Dynamic visualization using Leaflet
- **Modern UI**: Glassmorphic design with fluid animations
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Position updates every 5 seconds

## Tech Stack

- **Frontend**:
  - React.js
  - Leaflet Maps
  - CSS3 with Modern Features
  - Real-time Data Simulation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/VarshithNN/GhostBus_Detector.git
cd GhostBus_Detector
```

2. Install dependencies:
```bash
cd frontend
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`.

## Project Structure

```
ghost-bus-detector/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── MapView.jsx
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Features in Detail

### Map View
- Interactive map showing all buses in real-time
- Custom icons for active and ghost buses
- Detailed popup information for each bus
- Smooth animations for marker updates

### Bus Tracking
- Unique IDs for each bus (BUS001, BUS002, etc.)
- Real-time location updates
- Speed monitoring
- Route tracking
- Status indication (active/ghost)

### UI/UX
- Modern glassmorphic design
- Responsive layout
- Dark mode support
- Animated background effects
- Interactive controls
- Real-time statistics

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- OpenStreetMap for map data
- Leaflet.js community
- React.js community
- Icons and design inspiration from various open-source projects

## Contact

Connect with me on [LinkedIn](https://www.linkedin.com/in/varshithn)  
Project Link: [https://github.com/VarshithNN/GhostBus_Detector](https://github.com/VarshithNN/GhostBus_Detector)