import { Hospital } from "@/types";

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "h1",
    name: "National Hospital Abuja",
    type: "Federal",
    address: "265 Independence Ave, Central Business Dis, Abuja 900103",
    coordinates: { lat: 9.0446, lng: 7.4664 },
    lastVerified: "2024-01-15T10:00:00Z",
    equipment: [
      { id: "e1", name: "MRI Machine", isAvailable: true, lastUpdated: "2024-01-15T10:00:00Z" },
      { id: "e2", name: "ICU Beds", isAvailable: true, lastUpdated: "2024-01-14T15:30:00Z" },
      { id: "e3", name: "Snake Antivenom", isAvailable: false, lastUpdated: "2024-01-10T09:00:00Z" },
    ],
    contributor: { name: "Dr. Amina", role: "Doctor" }
  },
  {
    id: "h2",
    name: "Lagos University Teaching Hospital (LUTH)",
    type: "Teaching",
    address: "Ishaga Rd, Idi-Araba, Lagos 102215",
    coordinates: { lat: 6.5227, lng: 3.3623 },
    lastVerified: "2024-01-20T12:00:00Z",
    equipment: [
      { id: "e1", name: "MRI Machine", isAvailable: true, lastUpdated: "2024-01-20T12:00:00Z" },
      { id: "e2", name: "ICU Beds", isAvailable: true, lastUpdated: "2024-01-19T18:00:00Z" },
      { id: "e4", name: "Rabies Vaccine", isAvailable: true, lastUpdated: "2024-01-18T14:20:00Z" },
    ],
    contributor: { name: "Medical Student Assoc.", role: "Student" }
  },
  {
    id: "h3",
    name: "Garki Hospital",
    type: "State", // FCT Administration
    address: "Tafawa Balewa Way, Garki, Abuja",
    coordinates: { lat: 9.0337, lng: 7.4912 },
    lastVerified: "2023-11-05T08:00:00Z", // Older verification
    equipment: [
      { id: "e1", name: "MRI Machine", isAvailable: false, lastUpdated: "2023-11-05T08:00:00Z" },
      { id: "e3", name: "Snake Antivenom", isAvailable: true, lastUpdated: "2023-12-01T09:00:00Z" },
    ],
    contributor: { name: "Anonymous", role: "Public" }
  }
];
