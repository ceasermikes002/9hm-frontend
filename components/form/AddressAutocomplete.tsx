"use client";

import React from "react";
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import { useJsApiLoader } from "@react-google-maps/api";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ChevronsUpDown, MapPin } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const LIBRARIES: ("places")[] = ["places"];

export default function AddressAutocomplete({
  value,
  onChange,
  disabled,
}: AddressAutocompleteProps) {
  // 1. Check if API Key is present
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const hasApiKey = !!apiKey;

  // Debug logging
  React.useEffect(() => {
    console.log("API Key present:", hasApiKey);
    if (!hasApiKey) console.warn("Google Maps API Key is missing");
  }, [hasApiKey]);

  // 2. Load Google Script
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey || "",
    libraries: LIBRARIES,
  });

  React.useEffect(() => {
      console.log("Google Maps Script Loaded:", isLoaded);
      if (loadError) console.error("Google Maps Load Error:", loadError);
  }, [isLoaded, loadError]);

  // Fallback to simple textarea if no key or script failed to load
  if (!hasApiKey || loadError) {
    if (loadError) console.warn("Google Maps API failed to load:", loadError);
    
    return (
      <Textarea
        placeholder="Street address or nearest landmark..."
        className="resize-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
    );
  }

  if (!isLoaded) {
    return (
        <div className="space-y-2">
            <div className="h-10 w-full bg-gray-100 animate-pulse rounded-md" />
            <p className="text-xs text-gray-400">Loading maps...</p>
        </div>
    );
  }

  return <PlacesAutocomplete value={value} onChange={onChange} disabled={disabled} />;
}

function PlacesAutocomplete({
  value,
  onChange,
  disabled,
}: AddressAutocompleteProps) {
  const [open, setOpen] = React.useState(false);

  const {
    ready,
    value: inputValue,
    setValue: setInputValue,
    suggestions: { status, data },
    clearSuggestions,
    init,
  } = usePlacesAutocomplete({
    initOnMount: false,
    requestOptions: {
      componentRestrictions: { country: "ng" }, // Restrict to Nigeria
    },
    defaultValue: value,
    debounce: 300,
  });

  // Initialize places service when script is loaded
  React.useEffect(() => {
    if (window.google && window.google.maps && window.google.maps.places) {
        init();
    }
  }, [init]);

  // Debug suggestions
  React.useEffect(() => {
      console.log("Places Autocomplete Status:", status);
      console.log("Suggestions Data:", data);
  }, [status, data]);

  // Sync external value changes to internal state
  React.useEffect(() => {
    if (value !== inputValue) {
        // Only update if significantly different to avoid loops, 
        // but typically we trust parent value.
        // setInputValue(value, false); 
    }
  }, [value]);

  const handleSelect = async (address: string) => {
    setInputValue(address, false);
    clearSuggestions();
    onChange(address);
    setOpen(false);
    
    // Optional: We could get coordinates here if needed
    // const results = await getGeocode({ address });
    // const { lat, lng } = await getLatLng(results[0]);
  };

  const handleManualInput = (val: string) => {
      setInputValue(val);
      onChange(val);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-auto min-h-[2.5rem] py-2 text-left font-normal"
          disabled={disabled}
        >
          {value ? (
             <span className="truncate block max-w-[90%]">{value}</span>
          ) : (
            <span className="text-muted-foreground">Search for an address...</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput 
            placeholder="Search google maps..." 
            value={inputValue}
            onValueChange={handleManualInput} 
          />
          <CommandList>
            {/* Show manual entry option if typing */}
            {inputValue && (
                <CommandGroup heading="Manual Entry">
                    <CommandItem
                        value={inputValue}
                        onSelect={() => {
                            onChange(inputValue);
                            setOpen(false);
                        }}
                    >
                        <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                        Use &quot;{inputValue}&quot;
                    </CommandItem>
                </CommandGroup>
            )}

            {/* Google Suggestions */}
            {status === "OK" && (
                <CommandGroup heading="Suggestions">
                    {data.map(({ place_id, description }) => (
                        <CommandItem
                            key={place_id}
                            value={description}
                            onSelect={handleSelect}
                        >
                            <MapPin className="mr-2 h-4 w-4 text-blue-500" />
                            {description}
                        </CommandItem>
                    ))}
                </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
