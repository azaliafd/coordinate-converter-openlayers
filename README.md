# Coordinate Conversion Application

A modern web application for converting coordinates between DMS (Degrees, Minutes, Seconds) and DD (Decimal Degrees) formats with interactive OpenLayers map integration.

## Features

- **Interactive Map**: OpenLayers-powered OSM map with marker support
- **Bidirectional Conversion**: Convert between DMS ↔ DD formats
- **Real-time Preview**: See conversion results before adding to map
- **Marker Management**: Add, view, and remove coordinate markers
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Form Validation**: Comprehensive input validation and error handling
- **Unit Testing**: Complete test coverage with Jest

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Mapping**: OpenLayers 8
- **Testing**: Jest + React Testing Library
- **Build Tool**: Vite
- **Code Quality**: ESLint + TypeScript strict mode

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Modern web browser with JavaScript enabled

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd coordinate-conversion-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open application**
   Navigate to `http://localhost:5173` in your web browser

## Usage

### Converting Coordinates

1. **Open Conversion Form**
   - Click the floating blue button (➕) in the bottom-right corner

2. **Choose Conversion Mode**
   - **DMS to DD**: Convert from Degrees, Minutes, Seconds to Decimal Degrees
   - **DD to DMS**: Convert from Decimal Degrees to Degrees, Minutes, Seconds

3. **Enter Coordinates**
   - Fill in the coordinate values
   - Select appropriate directions (N/S for latitude, E/W for longitude)
   - Optionally add a marker label

4. **Preview Results**
   - Click "Show Preview" to see conversion results
   - Verify accuracy before adding to map

5. **Add to Map**
   - Click "Add to Map" to place marker on the map
   - Map automatically centers on the new marker

### Managing Markers

- **View Markers**: All markers are listed in the right sidebar
- **Remove Markers**: Click the trash icon next to any marker
- **Marker Details**: Each marker shows coordinates, label, and timestamp

## Testing

### Run Tests
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- **Coordinate Conversion**: Unit tests for all conversion functions
- **Validation**: Input validation and error handling tests
- **Hooks**: Custom hook functionality tests
- **Integration**: Component interaction tests

## Project Structure

```
src/
├── components/           # React components
│   ├── Map/             # OpenLayers map components
│   ├── ConversionForm/  # Coordinate conversion forms
│   ├── FloatingActionButton/ # FAB component
│   └── MarkerList/      # Marker management component
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── __tests__/           # Test files
```

## Architecture

### Component Hierarchy
```
App
├── MapContainer (OpenLayers integration)
├── ConversionForm (Modal)
│   ├── DMSForm (DMS input)
│   └── DDForm (DD input)
├── FloatingActionButton (FAB)
└── MarkerList (Sidebar)
```

### Data Flow
1. User inputs coordinates in conversion form
2. Validation occurs at form level
3. Coordinates converted using utility functions
4. New marker added to application state
5. Map updates with new marker
6. Marker list refreshes in sidebar

## Conversion Logic

### DMS to DD Formula
```
DD = |degrees| + minutes/60 + seconds/3600
```
- Apply negative sign for South (latitude) or West (longitude)

### DD to DMS Formula
```
degrees = floor(|DD|)
minutes = floor((|DD| - degrees) × 60)
seconds = ((|DD| - degrees) × 60 - minutes) × 60
```

## Coordinate Systems

- **Input Range**: 
  - Latitude: -90° to +90°
  - Longitude: -180° to +180°
- **Precision**: Up to 6 decimal places for DD
- **Validation**: Real-time input validation with error messages

## UI/UX Features

- **Responsive Layout**: Mobile-first design approach
- **Smooth Animations**: Hover states and transitions
- **Accessibility**: ARIA labels and keyboard navigation
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during operations

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Production Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Performance

- **Bundle Size**: Optimized with Vite tree-shaking
- **Map Performance**: Efficient marker rendering with OpenLayers
- **Memory Management**: Proper cleanup of map resources
- **Loading Time**: Fast initial load with code splitting


## Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Configured for React + TypeScript
- **JSDoc**: Comprehensive function documentation
- **Testing**: Minimum 80% code coverage
- **Formatting**: Consistent code style

## Known Issues

- Map tiles may load slowly on slower connections
- Large numbers of markers (>100) may impact performance

