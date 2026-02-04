# Feature 2: Core Architecture Implementation

## Overview
Implemented the foundational architecture for the application, including state management, type definitions, and the primary map component.

## Components Implemented

### 1. Global State Management
- **Library**: `zustand`
- **Store**: `store/useMapStore.ts`
- **State Tracked**: 
  - `center`: [lng, lat] coordinates (Default: Nigeria)
  - `zoom`: Zoom level (Default: 6)
  - `selectedHospitalId`: For sidebar/drawer interaction

### 2. Application Providers
- **File**: `providers/Providers.tsx`
- **Function**: Wraps the application with `QueryClientProvider` for TanStack Query integration.
- **Configuration**: Stale time set to 1 minute.

### 3. Type Definitions
- **File**: `types/index.ts`
- **Models**:
  - `Hospital`: Core data model including location and contributor info.
  - `EquipmentStatus`: Tracks availability and last updated time.
  - `MapState`: Interface for the Zustand store.

### 4. Map Canvas
- **File**: `components/map/MapCanvas.tsx`
- **Features**:
  - Initializes Mapbox GL JS.
  - Syncs map movement (move/zoom) to global store.
  - Error handling for missing API tokens.
  - Full-screen responsive layout.

## Next Steps
- Implement Hospital Sidebar/Drawer.
- Create mock data or API client for fetching hospitals.
- Add markers to the map.
