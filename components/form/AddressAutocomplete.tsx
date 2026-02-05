"use client";

import React, { useState, useEffect } from "react";
import {
  Command,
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
import { ChevronsUpDown, MapPin, Loader2 } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

interface MapboxFeature {
  id: string;
  place_name: string;
  center: [number, number];
}

export default function AddressAutocomplete({
  value,
  onChange,
  disabled,
}: AddressAutocompleteProps) {
  // Use Mapbox Token from env
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  
  // Fallback to simple textarea if no Mapbox token
  if (!mapboxToken) {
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

  return <MapboxAutocomplete value={value} onChange={onChange} disabled={disabled} token={mapboxToken} />;
}

function MapboxAutocomplete({
  value,
  onChange,
  disabled,
  token
}: AddressAutocompleteProps & { token: string }) {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState<MapboxFeature[]>([]);
  const [loading, setLoading] = useState(false);

  // Sync external value
  useEffect(() => {
    if (value !== inputValue) {
      // setInputValue(value); 
    }
  }, [value]);

  // Debounced Search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!inputValue || inputValue.length < 3) {
        setSuggestions([]);
        return;
      }

      // Don't search if the input matches the selected value (avoid re-searching selected item)
      if (inputValue === value) return;

      setLoading(true);
      try {
        const endpoint = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(inputValue)}.json`;
        const params = new URLSearchParams({
          access_token: token,
          country: 'ng', // Limit to Nigeria
          types: 'address,poi,neighborhood,locality',
          limit: '5',
          autocomplete: 'true'
        });

        const res = await fetch(`${endpoint}?${params}`);
        const data = await res.json();
        
        if (data.features) {
          setSuggestions(data.features);
        }
      } catch (error) {
        console.error("Mapbox Geocoding Error:", error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, token, value]);

  const handleSelect = (address: string) => {
    setInputValue(address);
    onChange(address);
    setOpen(false);
  };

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
            <span className="text-muted-foreground">Search address (Mapbox powered)...</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput 
            placeholder="Type address..." 
            value={inputValue}
            onValueChange={setInputValue} 
          />
          <CommandList>
            {/* Loading State */}
            {loading && (
                <div className="flex items-center justify-center p-4 text-sm text-gray-500">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Searching...
                </div>
            )}

            {/* Manual Entry Option */}
            {!loading && inputValue && (
                <CommandGroup heading="Manual Entry">
                    <CommandItem
                        value={inputValue}
                        onSelect={() => handleSelect(inputValue)}
                    >
                        <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                        Use &quot;{inputValue}&quot;
                    </CommandItem>
                </CommandGroup>
            )}

            {/* Suggestions */}
            {!loading && suggestions.length > 0 && (
                <CommandGroup heading="Suggestions">
                    {suggestions.map((feature) => (
                        <CommandItem
                            key={feature.id}
                            value={feature.place_name}
                            onSelect={() => handleSelect(feature.place_name)}
                        >
                            <MapPin className="mr-2 h-4 w-4 text-blue-500 shrink-0" />
                            <span className="truncate">{feature.place_name}</span>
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
