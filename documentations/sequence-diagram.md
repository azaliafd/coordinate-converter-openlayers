# Sequence Diagram - Coordinate Conversion Application

## Overview
This document outlines the sequence of interactions for key user flows in the coordinate conversion application.

## 1. DMS to DD Conversion Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant FAB as FloatingActionButton
    participant CF as ConversionForm
    participant DMSF as DMSForm
    participant CC as CoordinateConverter
    participant UM as useMarkers
    participant MC as MapContainer
    participant ML as MarkerList

    User->>FAB: Click floating button
    FAB->>App: onClick()
    App->>App: setIsFormOpen(true)
    App->>CF: render with isOpen=true
    
    User->>CF: Select "DMS to DD" tab
    CF->>CF: setMode('DMS_TO_DD')
    CF->>DMSF: render DMSForm
    
    User->>DMSF: Enter latitude DMS values
    DMSF->>DMSF: setLatitude(dmsCoordinate)
    User->>DMSF: Enter longitude DMS values
    DMSF->>DMSF: setLongitude(dmsCoordinate)
    User->>DMSF: Enter optional label
    DMSF->>DMSF: setLabel(string)
    
    User->>DMSF: Click "Show Preview"
    DMSF->>CC: dmsToDD(latitude)
    CC-->>DMSF: decimal degrees latitude
    DMSF->>CC: dmsToDD(longitude)
    CC-->>DMSF: decimal degrees longitude
    DMSF->>DMSF: Display preview
    
    User->>DMSF: Click "Add to Map"
    DMSF->>DMSF: handleSubmit()
    DMSF->>CF: onSubmit(dmsInput, label)
    CF->>CF: handleDMSSubmit()
    CF->>CC: convertDMSToCoordinatePair(dmsInput)
    CC->>CC: dmsToDD(latitude)
    CC->>CC: dmsToDD(longitude)
    CC-->>CF: CoordinatePair
    CF->>App: onAddToMap(coordinates, label)
    App->>UM: addMarker(coordinates, label)
    UM->>UM: Create new MapMarker
    UM->>UM: Update markers state
    UM-->>App: Updated markers array
    App->>MC: Re-render with new markers
    MC->>MC: Update OpenLayers map
    MC->>MC: Add marker to map
    MC->>MC: Center map on new marker
    App->>ML: Re-render with new markers
    ML->>ML: Display new marker in list
    App->>CF: onClose()
    CF->>App: Modal closes
```

## 2. DD to DMS Conversion Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant CF as ConversionForm
    participant DDF as DDForm
    participant CC as CoordinateConverter
    participant UM as useMarkers
    participant MC as MapContainer

    User->>CF: Select "DD to DMS" tab
    CF->>CF: setMode('DD_TO_DMS')
    CF->>DDF: render DDForm
    
    User->>DDF: Enter latitude DD values
    DDF->>DDF: setLatitude(ddCoordinate)
    User->>DDF: Enter longitude DD values
    DDF->>DDF: setLongitude(ddCoordinate)
    
    User->>DDF: Click "Show Preview"
    DDF->>CC: ddToDMS(latitude.value, true)
    CC-->>DDF: DMS latitude
    DDF->>CC: ddToDMS(longitude.value, false)
    CC-->>DDF: DMS longitude
    DDF->>DDF: Display DMS preview
    
    User->>DDF: Click "Add to Map"
    DDF->>CF: onSubmit(ddInput, label)
    CF->>CC: convertDDToCoordinatePair(ddInput)
    CC-->>CF: CoordinatePair
    CF->>App: onAddToMap(coordinates, label)
    App->>UM: addMarker(coordinates, label)
    UM-->>App: Updated markers
    App->>MC: Re-render with new markers
```

## 3. Map Initialization Flow

```mermaid
sequenceDiagram
    participant App
    participant MC as MapContainer
    participant OL as OpenLayers
    participant OSM as OSMSource

    App->>MC: Mount component
    MC->>MC: useEffect (initialization)
    MC->>OL: new Map()
    MC->>OSM: new OSM()
    MC->>OL: new TileLayer(OSM)
    MC->>OL: new VectorLayer()
    MC->>OL: new View() with Jakarta center
    OL->>MC: Map instance created
    MC->>OL: map.on('click', handler)
    MC->>MC: Store map reference
    
    Note over MC,OL: Map is ready for interaction
```

## 4. Marker Management Flow

```mermaid
sequenceDiagram
    participant User
    participant ML as MarkerList
    participant App
    participant UM as useMarkers
    participant MC as MapContainer
    participant OL as OpenLayers

    User->>ML: Click remove marker button
    ML->>App: onRemoveMarker(markerId)
    App->>UM: removeMarker(markerId)
    UM->>UM: Filter out marker by ID
    UM->>UM: Update markers state
    UM-->>App: Updated markers array
    App->>MC: Re-render with updated markers
    MC->>MC: useEffect (markers changed)
    MC->>OL: vectorSource.clear()
    MC->>OL: Add remaining markers
    MC->>ML: Re-render marker list
    ML->>ML: Update displayed markers
```

## 5. Error Handling Flow

```mermaid
sequenceDiagram
    participant User
    participant DMSF as DMSForm
    participant CC as CoordinateConverter
    participant CF as ConversionForm

    User->>DMSF: Enter invalid coordinates
    DMSF->>CF: onSubmit(invalidDMSInput)
    CF->>CC: convertDMSToCoordinatePair()
    CC->>CC: dmsToDD() validation
    CC-->>CF: throw Error("Invalid DMS values")
    CF->>CF: catch error
    CF->>CF: setError(error.message)
    CF->>CF: setIsLoading(false)
    CF->>CF: Display error message
    
    Note over User,CF: User sees error feedback
```

## 6. Application Lifecycle

```mermaid
sequenceDiagram
    participant Browser
    participant App
    participant UM as useMarkers
    participant MC as MapContainer

    Browser->>App: Load application
    App->>App: Initialize state
    App->>UM: Initialize useMarkers hook
    UM->>UM: Initialize empty markers array
    App->>MC: Mount MapContainer
    MC->>MC: Initialize OpenLayers map
    
    Note over App: Application ready for user interaction
    
    Browser->>App: User interacts
    App->>App: Handle user actions
    App->>UM: Update markers as needed
    App->>MC: Re-render map
    
    Browser->>App: Unmount application
    App->>MC: Cleanup map resources
    MC->>MC: Destroy OpenLayers instances
```

## Key Interaction Patterns

### 1. **Event-Driven Architecture**
- User actions trigger events
- Components communicate through callbacks
- State updates cause re-renders

### 2. **Unidirectional Data Flow**
- Data flows from parent to child components
- State updates propagate down the component tree
- Events bubble up through callback props

### 3. **Separation of Concerns**
- UI components handle presentation
- Utility functions handle business logic
- Custom hooks manage state and side effects

### 4. **Error Boundaries**
- Form validation at input level
- Conversion errors caught and displayed
- Graceful degradation for map failures

### 5. **Performance Optimization**
- Efficient re-rendering with React hooks
- OpenLayers resource management
- Debounced user input handling