# Shipyards Dashboard - Ship Management System

## Project Overview

The Shipyards Dashboard is an interactive ship management system built with Three.js that provides shipyard managers with at-a-glance visibility of ship status, parts, engines, fuel, and other critical components. The system features a 3D interactive cargo ship visualization with drill-down capabilities, status indicators, and comprehensive shipyard management features.

### Key Features
- **Interactive 3D Ship Visualization**: A detailed Three.js model of a cargo ship with clickable components
- **Real-time Status Monitoring**: Fuel levels, engine status, cargo loading, and maintenance status
- **Component Drill-down**: Detailed information about ship components with visual highlighting
- **Data Visualization**: Charts for fuel consumption, maintenance schedules, and component status
- **Shipyard Management**: Upcoming maintenance schedules, inventory status, and staff assignments
- **Search and Filter**: Search functionality and filtering options for quick access to information
- **Responsive Design**: Adapts to different screen sizes and devices

## Technologies Used

- **Three.js**: For 3D visualization and interaction
- **Chart.js**: For data visualization and charts
- **HTML5/CSS3/JavaScript**: Core web technologies
- **OrbitControls**: For interactive camera controls
- **WebGL**: For hardware-accelerated graphics

## File Structure

- `index.html`: Main HTML structure with dashboard layout and 3D visualization container
- `style.css`: Comprehensive styling for the dashboard UI
- `script.js`: Core JavaScript functionality including Three.js scene, interaction logic, and data handling
- `QWEN.md`: This documentation file

## Building and Running

The application is a client-side web application with no build process required. Simply serve the files using any HTTP server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000

# Or using any other static file server
```

Then open `http://localhost:8000` in a modern web browser.

## Key Functionality

### 3D Visualization
- Interactive cargo ship model with detailed components
- OrbitControls for panning, zooming, and rotating the view
- Clickable components to show detailed information
- Hover effects to highlight components
- Camera animation for focusing on specific components

### Dashboard Features
- Ship selection dropdown
- Status indicators with color coding
- Search functionality for ships, components, and staff
- Filter options for status and component types
- Navigation sidebar with different dashboard sections

### Data Management
- Mock data for multiple ships with detailed component information
- Maintenance scheduling system
- Inventory tracking
- Staff assignment tracking
- Dynamic chart generation for key metrics

### User Interface
- Responsive design that works on different screen sizes
- Color-coded status indicators
- Interactive charts and graphs
- Information panels for detailed component data
- Navigation controls for different views

## Development Conventions

### Code Structure
- The JavaScript code is organized into logical functions for initialization, 3D scene creation, user interaction, and data handling
- CSS uses meaningful class names and follows a component-based structure
- HTML is semantically structured with clear sections for different dashboard elements

### Interaction Patterns
- Mouse click handling for component selection
- Mouse move for hover effects
- Keyboard shortcuts (R, T, S, F, H) for common actions
- Form controls for search and filtering

### Data Architecture
- Component-based data structure for ships and their components
- Mock data organized in JavaScript objects and arrays
- Centralized DOM element references for efficient updates
- Event-driven approach for UI interactions

## Future Enhancements

The system is designed as a version 0 (v0) that can be developed further with features such as:
- Real-time data integration
- Advanced reporting capabilities
- User authentication and permissions
- Advanced analytics
- Mobile app integration
- Additional ship types and models

## Dependencies

The project uses CDN-hosted libraries:
- Three.js (r128) for 3D visualization
- OrbitControls from Three.js examples for camera controls
- Chart.js for data visualization