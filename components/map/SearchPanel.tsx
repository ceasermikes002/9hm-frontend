"use client";

import React, { useMemo } from "react";
import { Search, Filter, X, Plus, AlertCircle, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMapStore } from "@/store/useMapStore";
import { clsx } from "clsx";
import Link from "next/link";
import { MOCK_HOSPITALS } from "@/lib/mock-data";

const AVAILABLE_FILTERS = [
  "MRI Machine",
  "ICU Beds",
  "Snake Antivenom",
  "Rabies Vaccine",
  "Oxygen",
  "Blood Bank"
];

export default function SearchPanel() {
  const { 
    searchQuery, 
    setSearchQuery, 
    selectedEquipment, 
    toggleEquipmentFilter,
    resetMap
  } = useMapStore();

  const [isExpanded, setIsExpanded] = React.useState(false);

  // Calculate filtered count to provide feedback
  const filteredCount = useMemo(() => {
    return MOCK_HOSPITALS.filter(hospital => {
        const matchesSearch = searchQuery === "" || 
            hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            hospital.address.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesEquipment = selectedEquipment.length === 0 || 
            selectedEquipment.every(reqItem => 
                hospital.equipment.some(hItem => hItem.name === reqItem && hItem.isAvailable)
            );

        return matchesSearch && matchesEquipment;
    }).length;
  }, [searchQuery, selectedEquipment]);

  return (
    <div className="absolute top-4 left-4 z-10 w-[90%] max-w-md flex flex-col gap-2">
      {/* Search Bar */}
      <div className="relative shadow-lg rounded-lg bg-white">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input 
          placeholder="Search hospitals, locations..." 
          className="pl-9 pr-4 h-12 border-0 focus-visible:ring-0 rounded-lg bg-white"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery("")}
            className="absolute right-12 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          className={clsx(
            "absolute right-2 top-1/2 -translate-y-1/2 hover:bg-gray-100",
            (isExpanded || selectedEquipment.length > 0) && "text-blue-600 bg-blue-50 hover:bg-blue-100"
          )}
          onClick={() => setIsExpanded(!isExpanded)}
          title="Filter"
        >
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      <Button
        variant="secondary"
        size="sm" 
        className="w-full bg-white/90 backdrop-blur shadow-sm hover:bg-gray-100 text-xs h-8 text-gray-600"
        onClick={resetMap}
      >
        <RotateCcw className="w-3 h-3 mr-1.5" /> Reset Map View
      </Button>

      {/* Expanded Filters */}
      {(isExpanded || selectedEquipment.length > 0) && (
        <div className="bg-white p-3 rounded-lg shadow-lg animate-in fade-in slide-in-from-top-2 border border-gray-100 space-y-3">
          
          {/* Filter Header */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Equipment</span>
            {selectedEquipment.length > 0 && (
                <button 
                    onClick={() => selectedEquipment.forEach(e => toggleEquipmentFilter(e))}
                    className="text-xs text-blue-600 hover:underline"
                >
                    Clear all
                </button>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_FILTERS.map((item) => {
              const isSelected = selectedEquipment.includes(item);
              return (
                <Badge
                  key={item}
                  variant={isSelected ? "default" : "outline"}
                  className={clsx(
                    "cursor-pointer transition-all hover:opacity-80 px-3 py-1.5",
                    isSelected ? "bg-blue-600 border-blue-600" : "bg-white hover:bg-gray-50 text-gray-600"
                  )}
                  onClick={() => toggleEquipmentFilter(item)}
                >
                  {item}
                </Badge>
              );
            })}
          </div>

          {/* Results Count / Feedback */}
          <div className="pt-2 border-t border-gray-100 text-xs text-gray-500 flex items-center gap-1.5">
             {filteredCount === 0 ? (
                <>
                    <AlertCircle className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-orange-600 font-medium">No hospitals found matching filters.</span>
                </>
             ) : (
                <span>Found <strong>{filteredCount}</strong> hospital{filteredCount !== 1 && 's'}.</span>
             )}
          </div>
        </div>
      )}

      {/* Contribution Call to Action */}
      <Link href="/submit">
        <Button 
            className={clsx(
                "w-full shadow-lg gap-2 transition-colors",
                filteredCount === 0 && (searchQuery || selectedEquipment.length > 0)
                    ? "bg-orange-600 hover:bg-orange-700 text-white" 
                    : "bg-blue-600 hover:bg-blue-700 text-white"
            )}
        >
            <Plus className="w-4 h-4" /> 
            {filteredCount === 0 && (searchQuery || selectedEquipment.length > 0) 
                ? "Don't see it? Add Missing Hospital" 
                : "Contribute Data"
            }
        </Button>
      </Link>
    </div>
  );
}
