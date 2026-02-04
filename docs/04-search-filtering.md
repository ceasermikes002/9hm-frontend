# Feature 4: Search & Filtering

## Overview
Implemented real-time filtering for the map. Users can now search by name/address and filter by specific equipment availability (e.g., "Show me hospitals with MRI + ICU").

## Components Implemented

### 1. SearchPanel Component
- **File**: `components/map/SearchPanel.tsx`
- **UI**: Floating card with Search Input and Filter toggle.
- **Interactions**:
  - Typing in search bar updates `searchQuery` in global store.
  - Expanding filters shows badges for equipment types.
  - Clicking a badge toggles it in `selectedEquipment` array.

### 2. Map Filtering Logic
- **File**: `components/map/MapCanvas.tsx`
- **Logic**:
  - `useEffect` now depends on `[searchQuery, selectedEquipment]`.
  - Filters `MOCK_HOSPITALS` based on:
    1.  **Text Match**: Name or Address (Case-insensitive).
    2.  **Equipment Match**: AND logic (Hospital must have *all* selected items available).
  - **Marker Management**: Clears existing markers and re-renders only the filtered set.

### 3. State Management
- **Store**: `useMapStore.ts`
- **New Actions**: `setSearchQuery`, `toggleEquipmentFilter`.
- **New State**: `searchQuery` (string), `selectedEquipment` (string array).

## Verification
- **Linting**: Passed.
- **Build**: Passed.
