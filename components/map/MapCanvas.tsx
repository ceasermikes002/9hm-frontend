"use client";

import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore } from '@/store/useMapStore';
import { MOCK_HOSPITALS } from '@/lib/mock-data';

// Ensure token is set
if (process.env.NEXT_PUBLIC_MAPBOX_TOKEN) {
  mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
}

const NIGERIA_BOUNDS: [number, number, number, number] = [2.5, 4.0, 15.0, 14.5]; 

export default function MapCanvas() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  
  // Connect to store
  const { center, zoom, setCenter, setZoom, setSelectedHospital, searchQuery, selectedEquipment } = useMapStore();

  // 1. Initialize Map
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_MAPBOX_TOKEN) return;
    if (map.current) return; // initialize map only once
    if (!mapContainer.current) return;

    try {
        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/streets-v12', 
            center: center,
            zoom: zoom,
            maxBounds: NIGERIA_BOUNDS as mapboxgl.LngLatBoundsLike, // Restrict panning to Nigeria
            minZoom: 5, // Prevent zooming out too far
        });

        // nav controls
        map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

        map.current.on('move', () => {
            if (!map.current) return;
            const newCenter = map.current.getCenter();
            const newZoom = map.current.getZoom();
            // Only update store if meaningful change (prevent loop with setCenter)
            setCenter([newCenter.lng, newCenter.lat]);
            setZoom(newZoom);
        });
    } catch (err) {
        console.error("Error initializing map:", err);
    }
  }, []); // Run once on mount

  // 2. React to Store Changes (e.g. Reset)
  useEffect(() => {
    if (!map.current) return;
    
    const currentCenter = map.current.getCenter();
    const currentZoom = map.current.getZoom();

    // Check distance to avoid infinite loops or jitter
    const dist = Math.sqrt(
        Math.pow(currentCenter.lng - center[0], 2) + 
        Math.pow(currentCenter.lat - center[1], 2)
    );

    if (dist > 0.01 || Math.abs(currentZoom - zoom) > 0.1) {
        map.current.flyTo({
            center: center,
            zoom: zoom,
            essential: true
        });
    }
  }, [center, zoom]);

  // 3. Handle Filtering & Markers
  useEffect(() => {
     if (!map.current) return;

     // Clear existing markers using the ref
     markersRef.current.forEach(marker => marker.remove());
     markersRef.current = [];

     // Filter Logic
     const filteredHospitals = MOCK_HOSPITALS.filter(hospital => {
         // 1. Text Search (Name OR Address)
         const matchesSearch = searchQuery === "" || 
             hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             hospital.address.toLowerCase().includes(searchQuery.toLowerCase());

         // 2. Equipment Filter (AND logic - hospital must have ALL selected items)
         const matchesEquipment = selectedEquipment.length === 0 || 
             selectedEquipment.every(reqItem => 
                 hospital.equipment.some(hItem => hItem.name === reqItem && hItem.isAvailable)
             );

         return matchesSearch && matchesEquipment;
     });

     // Add markers for filtered hospitals
     filteredHospitals.forEach((hospital) => {
         if (!map.current) return;

         // Simple default marker for now
         const marker = new mapboxgl.Marker({ color: '#ef4444' }) // Red default
             .setLngLat([hospital.coordinates.lng, hospital.coordinates.lat])
             .addTo(map.current!); // Non-null assertion since we checked above

         // Add click event to marker element
         marker.getElement().style.cursor = 'pointer';
         
         marker.getElement().addEventListener('click', (e) => {
             e.stopPropagation(); // Prevent map click
             setSelectedHospital(hospital.id);
             // Fly to location
             map.current?.flyTo({
                 center: [hospital.coordinates.lng, hospital.coordinates.lat],
                 zoom: 14,
                 essential: true
             });
         });

         // Track the marker so we can remove it later
         markersRef.current.push(marker);
     });

  }, [searchQuery, selectedEquipment, setSelectedHospital]); // Re-run when filters change

  if (!process.env.NEXT_PUBLIC_MAPBOX_TOKEN) {
    return <div className="flex items-center justify-center h-full bg-red-50 text-red-600">Mapbox token is missing. Please set NEXT_PUBLIC_MAPBOX_TOKEN in .env</div>;
  }

  return (
    <div ref={mapContainer} className="w-full h-full min-h-screen" />
  );
}
