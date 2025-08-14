# Class Diagram - Coordinate Conversion Application

## Overview
This document outlines the class relationships and structure for the coordinate conversion application using React components and TypeScript interfaces.

```mermaid
classDiagram
    %% Core Types and Interfaces
    class CoordinatePair {
        +latitude: number
        +longitude: number
    }
    
    class DMSCoordinate {
        +degrees: number
        +minutes: number
        +seconds: number
        +direction: 'N'|'S'|'E'|'W'
    }
    
    class DDCoordinate {
        +value: number
        +direction: 'N'|'S'|'E'|'W'
    }
    
    class MapMarker {
        +id: string
        +coordinates: CoordinatePair
        +label?: string
        +timestamp: Date
    }
    
    class DMSInput {
        +latitude: DMSCoordinate
        +longitude: DMSCoordinate
    }
    
    class DDInput {
        +latitude: DDCoordinate
        +longitude: DDCoordinate
    }
    
    %% Utility Classes
    class CoordinateConverter {
        +dmsToDD(dms: DMSCoordinate): number
        +ddToDMS(dd: number, isLatitude: boolean): DMSCoordinate
        +convertDMSToCoordinatePair(dmsInput: DMSInput): CoordinatePair
        +convertDDToCoordinatePair(ddInput: DDInput): CoordinatePair
        +formatDMS(dms: DMSCoordinate): string
        +formatDD(dd: number, direction: string): string
        +validateCoordinates(coordinates: CoordinatePair): boolean
    }
    
    %% React Components
    class App {
        -isFormOpen: boolean
        -markers: MapMarker[]
        +handleAddToMap(coordinates: CoordinatePair, label?: string): void
        +handleMapClick(coordinates: CoordinatePair): void
        +render(): JSX.Element
    }
    
    class MapContainer {
        +markers: MapMarker[]
        +onMapClick?: (coordinates: CoordinatePair) => void
        +className?: string
        -mapRef: RefObject~HTMLDivElement~
        -mapInstanceRef: RefObject~Map~
        -vectorSourceRef: RefObject~VectorSource~
        +render(): JSX.Element
    }
    
    class ConversionForm {
        +isOpen: boolean
        +onClose: () => void
        +onAddToMap: (coordinates: CoordinatePair, label?: string) => void
        -mode: ConversionMode
        -isLoading: boolean
        -error: string | null
        +handleDMSSubmit(dmsInput: DMSInput, label?: string): Promise~void~
        +handleDDSubmit(ddInput: DDInput, label?: string): Promise~void~
        +render(): JSX.Element
    }
    
    class DMSForm {
        +onSubmit: (dmsInput: DMSInput, label?: string) => void
        +isLoading?: boolean
        +onCancel: () => void
        -latitude: DMSCoordinate
        -longitude: DMSCoordinate
        -label: string
        -showPreview: boolean
        +handleSubmit(e: FormEvent): void
        +getPreview(): object | null
        +render(): JSX.Element
    }
    
    class DDForm {
        +onSubmit: (ddInput: DDInput, label?: string) => void
        +isLoading?: boolean
        +onCancel: () => void
        -latitude: DDCoordinate
        -longitude: DDCoordinate
        -label: string
        -showPreview: boolean
        +handleSubmit(e: FormEvent): void
        +getPreview(): object | null
        +render(): JSX.Element
    }
    
    class FloatingActionButton {
        +onClick: () => void
        +className?: string
        +render(): JSX.Element
    }
    
    class MarkerList {
        +markers: MapMarker[]
        +onRemoveMarker: (id: string) => void
        +className?: string
        +render(): JSX.Element
    }
    
    %% Custom Hooks
    class useMarkers {
        -markers: MapMarker[]
        +addMarker(coordinates: CoordinatePair, label?: string): void
        +removeMarker(id: string): void
        +clearMarkers(): void
        +getMarkerById(id: string): MapMarker | undefined
    }
    
    %% Relationships
    App --> MapContainer : uses
    App --> ConversionForm : uses
    App --> FloatingActionButton : uses
    App --> MarkerList : uses
    App --> useMarkers : uses
    
    ConversionForm --> DMSForm : contains
    ConversionForm --> DDForm : contains
    ConversionForm --> CoordinateConverter : uses
    
    DMSForm --> DMSInput : creates
    DMSForm --> DMSCoordinate : uses
    DMSForm --> CoordinateConverter : uses
    
    DDForm --> DDInput : creates
    DDForm --> DDCoordinate : uses
    DDForm --> CoordinateConverter : uses
    
    MapContainer --> MapMarker : displays
    MapContainer --> CoordinatePair : uses
    
    MarkerList --> MapMarker : displays
    MarkerList --> CoordinateConverter : uses
    
    useMarkers --> MapMarker : manages
    useMarkers --> CoordinatePair : uses
    
    CoordinateConverter --> DMSCoordinate : processes
    CoordinateConverter --> DDCoordinate : processes
    CoordinateConverter --> CoordinatePair : creates
    CoordinateConverter --> DMSInput : processes
    CoordinateConverter --> DDInput : processes
```

## Component Hierarchy

```
App (Root Component)
├── Header
├── Main Content
│   ├── MapContainer (OpenLayers Integration)
│   └── Sidebar
│       ├── MarkerList
│       ├── Instructions Card
│       └── Format Examples Card
├── FloatingActionButton
└── ConversionForm (Modal)
    ├── Tab Navigation
    ├── DMSForm (DMS to DD conversion)
    └── DDForm (DD to DMS conversion)
```

## Key Design Patterns

### 1. **Component Composition**
- App component orchestrates all child components
- Each component has a single responsibility
- Props drilling is minimized through proper state management

### 2. **Custom Hooks Pattern**
- `useMarkers` hook encapsulates marker management logic
- Provides clean API for marker operations
- Maintains separation of concerns

### 3. **Strategy Pattern**
- ConversionForm switches between DMSForm and DDForm
- Each form handles its specific conversion logic
- Unified interface through common props

### 4. **Observer Pattern**
- Map updates automatically when markers change
- Form submissions trigger map updates
- Event-driven architecture for user interactions

## Data Flow

1. **User Input** → Form Components (DMSForm/DDForm)
2. **Form Validation** → CoordinateConverter utilities
3. **Coordinate Conversion** → CoordinatePair creation
4. **State Update** → useMarkers hook
5. **UI Update** → MapContainer and MarkerList re-render
6. **Map Interaction** → OpenLayers API calls

## Type Safety

- All components use TypeScript interfaces
- Strict type checking for coordinate data
- Generic types for reusable components
- Comprehensive error handling with typed exceptions