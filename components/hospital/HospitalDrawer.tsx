"use client";

import React, { useMemo } from "react";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from "@/components/ui/sheet";
import { useMapStore } from "@/store/useMapStore";
import { MOCK_HOSPITALS } from "@/lib/mock-data";
import { formatDistanceToNow } from "date-fns";
import { CheckCircle2, XCircle, Clock, MapPin, User, ShieldCheck } from "lucide-react";
import { clsx } from "clsx";

export default function HospitalDrawer() {
  const { selectedHospitalId, setSelectedHospital } = useMapStore();
  
  // Derive hospital directly from state
  const hospital = useMemo(() => {
    return MOCK_HOSPITALS.find(h => h.id === selectedHospitalId) || null;
  }, [selectedHospitalId]);

  const isOpen = !!selectedHospitalId;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setSelectedHospital(null);
    }
  };

  if (!hospital) return null;

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange} modal={false}>
      <SheetContent side="right" className="w-[100%] sm:w-[540px] overflow-y-auto sm:max-w-md shadow-xl border-l border-gray-200 p-0">
        <div className="h-full flex flex-col bg-white">
            {/* Header Image Placeholder */}
            <div className="h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                <MapPin className="w-12 h-12 opacity-20" />
            </div>

            <div className="p-6 space-y-6">
                <SheetHeader className="text-left space-y-1">
                <div className="flex items-center gap-2 mb-2">
                    <span className={clsx(
                        "px-2 py-0.5 rounded-full text-xs font-medium border",
                        hospital.type === 'Federal' ? "bg-purple-50 text-purple-700 border-purple-200" :
                        hospital.type === 'Private' ? "bg-blue-50 text-blue-700 border-blue-200" :
                        "bg-gray-50 text-gray-700 border-gray-200"
                    )}>
                        {hospital.type}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                        <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                </div>
                <SheetTitle className="text-2xl font-bold text-gray-900">{hospital.name}</SheetTitle>
                <SheetDescription className="flex items-start gap-1.5 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                    {hospital.address}
                </SheetDescription>
                </SheetHeader>

                {/* Equipment Status */}
                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Equipment & Services</h3>
                    <div className="grid gap-3">
                        {hospital.equipment.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                                <div className="flex items-center gap-3">
                                    {item.isAvailable ? (
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    ) : (
                                        <XCircle className="w-5 h-5 text-red-500" />
                                    )}
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-xs text-gray-500">
                                            Updated {formatDistanceToNow(new Date(item.lastUpdated))} ago
                                        </p>
                                    </div>
                                </div>
                                <div className={clsx(
                                    "w-2 h-2 rounded-full",
                                    item.isAvailable ? "bg-green-500" : "bg-red-500"
                                )} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contributor Info */}
                <div className="pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-2">
                            <User className="w-3 h-3" />
                            <span>Added by <span className="font-medium text-gray-700">@{hospital.contributor?.name}</span> ({hospital.contributor?.role})</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>Last verified {formatDistanceToNow(new Date(hospital.lastVerified))} ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
