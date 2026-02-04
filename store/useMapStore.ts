import { create } from 'zustand';
import { MapState } from '@/types';

interface MapStore extends MapState {
  setCenter: (center: [number, number]) => void;
  setZoom: (zoom: number) => void;
  setSelectedHospital: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  toggleEquipmentFilter: (equipment: string) => void;
  resetMap: () => void;
}

export const useMapStore = create<MapStore>((set) => ({
  center: [9.0820, 8.6753], // Nigeria center approx
  zoom: 6,
  selectedHospitalId: null,
  searchQuery: "",
  selectedEquipment: [],
  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  setSelectedHospital: (id) => set({ selectedHospitalId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleEquipmentFilter: (equipment) => set((state) => {
    const isSelected = state.selectedEquipment.includes(equipment);
    return {
      selectedEquipment: isSelected
        ? state.selectedEquipment.filter((e) => e !== equipment)
        : [...state.selectedEquipment, equipment]
    };
  }),
  resetMap: () => set({
    center: [9.0820, 8.6753],
    zoom: 6,
    searchQuery: "",
    selectedEquipment: [],
    selectedHospitalId: null
  }),
}));
