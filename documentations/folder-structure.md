# Folder Structure Documentation

## Overview
This document explains the folder structure and organization principles used in the coordinate conversion application.

## Project Structure

```
coordinate-conversion-app/
├── public/                          # Static assets
│   ├── vite.svg                    # Vite logo
│   └── favicon.ico                 # Application favicon
├── src/                            # Source code
│   ├── components/                 # React components (organized by feature)
│   │   ├── Map/                   # Map-related components
│   │   │   └── MapContainer.tsx   # OpenLayers map integration
│   │   ├── ConversionForm/        # Coordinate conversion components
│   │   │   ├── ConversionForm.tsx # Main conversion modal
│   │   │   ├── DMSForm.tsx       # DMS input form
│   │   │   └── DDForm.tsx        # DD input form
│   │   ├── FloatingActionButton/  # FAB component
│   │   │   └── FloatingActionButton.tsx
│   │   └── MarkerList/           # Marker management components
│   │       └── MarkerList.tsx    # Sidebar marker list
│   ├── hooks/                     # Custom React hooks
│   │   └── useMarkers.ts         # Marker state management
│   ├── types/                     # TypeScript type definitions
│   │   └── coordinates.ts        # Coordinate-related types
│   ├── utils/                     # Utility functions
│   │   └── coordinateConverter.ts # Conversion logic
│   ├── __tests__/                # Unit tests
│   │   ├── coordinateConverter.test.ts
│   │   └── useMarkers.test.ts
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Application entry point
│   ├── index.css                 # Global styles (Tailwind)
│   ├── vite-env.d.ts            # Vite type definitions
│   └── setupTests.ts            # Jest test setup
├── docs/                         # Documentation
│   ├── class-diagram.md         # Class relationships
│   ├── sequence-diagram.md      # Process flows
│   └── folder-structure.md      # This file
├── dist/                        # Build output (generated)
├── node_modules/               # Dependencies (generated)
├── .gitignore                  # Git ignore rules
├── eslint.config.js           # ESLint configuration
├── jest.config.js             # Jest test configuration
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Dependency lock file
├── postcss.config.js          # PostCSS configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── tsconfig.app.json          # App-specific TypeScript config
├── tsconfig.node.json         # Node-specific TypeScript config
├── vite.config.ts             # Vite build configuration
├── index.html                 # HTML entry point
└── README.md                  # Project documentation
```

## Folder Organization Principles

### 1. **Feature-Based Component Organization**

Components are organized by feature/domain rather than by type:

```
components/
├── Map/                    # All map-related components
├── ConversionForm/         # All form-related components
├── FloatingActionButton/   # Standalone UI component
└── MarkerList/            # Marker management components
```

**Benefits:**
- Easy to locate related functionality
- Promotes component reusability
- Scales well as the application grows
- Clear separation of concerns

### 2. **Separation of Concerns**

```
src/
├── components/    # UI presentation layer
├── hooks/         # State management and side effects
├── types/         # Type definitions and interfaces
├── utils/         # Pure business logic functions
└── __tests__/     # Unit tests
```

**Benefits:**
- Clear responsibility boundaries
- Easier testing and maintenance
- Promotes code reusability
- Better type safety

### 3. **Co-location of Related Files**

Each feature folder contains all related files:

```
ConversionForm/
├── ConversionForm.tsx     # Main component
├── DMSForm.tsx           # Sub-component
└── DDForm.tsx            # Sub-component
```

**Benefits:**
- Reduces cognitive load
- Easier refactoring
- Better encapsulation
- Clearer dependencies

## Component Naming Conventions

### 1. **PascalCase for Components**
- `MapContainer.tsx`
- `ConversionForm.tsx`
- `FloatingActionButton.tsx`

### 2. **camelCase for Utilities and Hooks**
- `coordinateConverter.ts`
- `useMarkers.ts`

### 3. **kebab-case for Configuration Files**
- `eslint.config.js`
- `jest.config.js`
- `tailwind.config.js`

## File Naming Patterns

### 1. **Component Files**
```
ComponentName.tsx          # React component
ComponentName.test.tsx     # Component tests
ComponentName.stories.tsx  # Storybook stories (if used)
```

### 2. **Utility Files**
```
utilityName.ts            # Utility functions
utilityName.test.ts       # Utility tests
```

### 3. **Type Files**
```
typeName.ts               # Type definitions
```

## Import/Export Patterns

### 1. **Named Exports for Components**
```typescript
// MapContainer.tsx
export const MapContainer: React.FC<MapContainerProps> = ({ ... }) => {
  // Component implementation
};
```

### 2. **Named Exports for Utilities**
```typescript
// coordinateConverter.ts
export const dmsToDD = (dms: DMSCoordinate): number => {
  // Function implementation
};
```

### 3. **Default Export for Main App**
```typescript
// App.tsx
function App() {
  // App implementation
}

export default App;
```

## Testing Structure

### 1. **Co-located Tests**
Tests are placed in a dedicated `__tests__` folder:

```
src/
├── __tests__/
│   ├── coordinateConverter.test.ts
│   └── useMarkers.test.ts
└── components/
    └── Map/
        └── MapContainer.tsx
```

### 2. **Test File Naming**
- `*.test.ts` for utility function tests
- `*.test.tsx` for component tests

## Configuration Files Location

### 1. **Root Level Configuration**
All build and development configuration files are at the root:
- `package.json` - Project metadata and dependencies
- `vite.config.ts` - Build configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Styling configuration
- `jest.config.js` - Testing configuration

### 2. **Source Level Configuration**
- `src/setupTests.ts` - Test environment setup
- `src/vite-env.d.ts` - Vite type definitions

## Scalability Considerations

### 1. **Easy Feature Addition**
New features can be added by creating new folders in `components/`:

```
components/
├── Map/
├── ConversionForm/
├── FloatingActionButton/
├── MarkerList/
└── NewFeature/           # Easy to add
    ├── NewFeature.tsx
    └── SubComponent.tsx
```

### 2. **Shared Components**
Common UI components can be extracted to a `shared/` or `common/` folder:

```
components/
├── shared/               # Reusable components
│   ├── Button/
│   ├── Modal/
│   └── Input/
├── Map/
└── ConversionForm/
```

### 3. **Service Layer**
As the application grows, services can be added:

```
src/
├── services/            # API calls and external services
│   ├── mapService.ts
│   └── coordinateService.ts
├── components/
└── utils/
```

## Best Practices

### 1. **Single Responsibility**
- Each file has one primary purpose
- Components focus on presentation
- Utilities handle business logic
- Hooks manage state and effects

### 2. **Clear Dependencies**
- Import paths are explicit
- No circular dependencies
- Minimal coupling between modules

### 3. **Consistent Structure**
- All similar files follow the same pattern
- Naming conventions are applied consistently
- Folder hierarchy is logical and predictable

### 4. **Documentation**
- Each major folder has a clear purpose
- Complex components include JSDoc comments
- README files explain setup and usage

This folder structure promotes maintainability, scalability, and developer productivity while following React and TypeScript best practices.