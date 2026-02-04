export type HospitalType = 'Federal' | 'State' | 'Private' | 'Teaching';

export interface EquipmentStatus {
  id: string;
  name: string; // e.g., "MRI", "ICU"
  isAvailable: boolean;
  lastUpdated: string; // ISO date
}

export interface Hospital {
  id: string;
  name: string;
  type: HospitalType;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  equipment: EquipmentStatus[];
  lastVerified: string; // ISO date
  contributor?: {
    name: string;
    role: string; // e.g., "Doctor", "Student"
  };
}

export interface MapState {
  center: [number, number];
  zoom: number;
  selectedHospitalId: string | null;
  searchQuery: string;
  selectedEquipment: string[]; // e.g. ["MRI Machine", "ICU Beds"]
}
