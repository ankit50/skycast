"use client";
import { Button } from "@/components/ui/button";
import { useGeoLocation } from "@/hooks/useGeoLocation";
import { RefreshCw } from "lucide-react";

export default function Home() {
  const { coordinates, error, getLocation, isLoading } = useGeoLocation();
  console.log(coordinates);
  return (
    <div className="space-y-4">
      {/* Favouriate Cities */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">My Location</h1>
        <Button variant={"outline"} size={"icon"}>
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      {/* Currrent an dhourly weather */}
    </div>
  );
}
