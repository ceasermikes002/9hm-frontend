import MapCanvas from "@/components/map/MapCanvas";
import HospitalDrawer from "@/components/hospital/HospitalDrawer";
import SearchPanel from "@/components/map/SearchPanel";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between relative overflow-hidden">
      <div className="w-full h-screen absolute inset-0 z-0">
        <MapCanvas />
      </div>
      <SearchPanel />
      <HospitalDrawer />
    </main>
  );
}
