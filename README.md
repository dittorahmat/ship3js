# Shipyards Dashboard - Ship Management System

An interactive ship management dashboard that provides shipyard managers with at-a-glance visibility of ship status, parts, engines, fuel, and other critical components. Built with Three.js for 3D visualization and modern web technologies.

## 🚢 Features

- **Interactive 3D Ship Visualization**: Detailed cargo ship model with clickable components
- **Real-time Status Monitoring**: Fuel levels, engine status, cargo loading, and maintenance status
- **Component Drill-down**: Detailed information about ship components with visual highlighting
- **Data Visualization**: Charts for fuel consumption, maintenance schedules, and component status
- **Shipyard Management**: Upcoming maintenance schedules, inventory status, and staff assignments
- **Search and Filter**: Search functionality and filtering options for quick access to information
- **Responsive Design**: Adapts to different screen sizes and devices

## 🛠️ Technologies Used

- **Three.js**: 3D visualization and interaction
- **Chart.js**: Data visualization and charts
- **HTML5/CSS3/JavaScript**: Core web technologies
- **OrbitControls**: Interactive camera controls
- **WebGL**: Hardware-accelerated graphics

## 🚀 Getting Started

### Prerequisites
- A modern web browser with WebGL support
- No build tools required

### Running the Application
The application is a client-side web application that can be served with any HTTP server:

```bash
# Navigate to the project directory
cd /path/to/ship3js

# Using Python 3
python3 -m http.server 8000

# Using Node.js http-server (install first if needed)
npm install -g http-server
http-server -p 8000

# Or using any other static file server
```

Then open `http://localhost:8000` in your browser.

## 📊 Dashboard Overview

### 3D Visualization Panel
- Interactive cargo ship model with detailed components
- OrbitControls for panning, zooming, and rotating the view
- Clickable components to show detailed information
- Hover effects to highlight components
- Camera animation for focusing on specific components

### Information Panels
- Ship status indicators (fuel level, engine status, cargo loading)
- Component details with maintenance information
- Voyage information (departure/arrival ports, voyage number)

### Data Visualization
- Fuel consumption trends
- Maintenance schedules
- Component status overview
- Inventory tracking

### Management Features
- Maintenance scheduling
- Inventory status tracking
- Staff assignments
- Multiple ship selection

## 🎮 User Interactions

- **Mouse Navigation**: Use mouse to pan, zoom, and rotate the 3D view
- **Component Selection**: Click on ship components to see detailed information
- **Keyboard Shortcuts**:
  - `R` - Reset view
  - `T` - Top view
  - `S` - Side view
  - `F` - Front view
  - `H` - Toggle cargo holds
- **Search**: Search for ships, components, and staff
- **Filters**: Filter by status and component type
- **Ship Selection**: Choose different ships from the dropdown

## 📁 File Structure

```
ship3js/
├── index.html          # Main HTML structure
├── script.js           # JavaScript functionality
├── style.css           # Styling and layout
└── README.md           # This file
```

## 🤝 Contributing

This project serves as a version 0 (v0) that can be developed further. Contributions are welcome for features such as:

- Real-time data integration
- Advanced reporting capabilities
- User authentication and permissions
- Advanced analytics
- Mobile app integration
- Additional ship types and models

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, please open an issue in the repository or contact the development team.