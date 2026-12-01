import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, LocateFixed, MapPin } from 'lucide-react';
import type { LatLngPoint } from '../types';

interface DeliveryMapPickerProps {
  coordinates: LatLngPoint;
  onSelectLocation: (coords: LatLngPoint, formattedAddress?: string) => void;
  showSearch?: boolean;
  heightClass?: string;
  mapIdKey?: string;
}

function MapCameraSync({ coordinates }: { coordinates: LatLngPoint }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(coordinates);
  }, [map, coordinates.lat, coordinates.lng]);

  return null;
}

interface PlaceSearchBoxProps {
  onSelectPlace: (coords: LatLngPoint, formattedAddress: string) => void;
}

function PlaceSearchBox({ onSelectPlace }: PlaceSearchBoxProps) {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const hostRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onSelectPlace);
  callbackRef.current = onSelectPlace;

  useEffect(() => {
    if (!placesLib || !hostRef.current) return;

    const host = hostRef.current;
    host.innerHTML = '';

    // Imperative mount required for GMP Web Components in React (avoids prop stringification)
    const autocompleteEl = new placesLib.PlaceAutocompleteElement({
      includedRegionCodes: ['et'],
      placeholder: 'Search Addis Ababa street, area, or landmark...',
      internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
    });
    autocompleteEl.style.width = '100%';
    autocompleteEl.style.colorScheme = 'light';

    const handlePlaceSelect = async (event: Event) => {
      const selectEvent = event as google.maps.places.PlacePredictionSelectEvent;
      if (!selectEvent.placePrediction) return;

      try {
        const place = selectEvent.placePrediction.toPlace();
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
        });

        if (place.location) {
          const nextCoords: LatLngPoint = {
            lat: place.location.lat(),
            lng: place.location.lng(),
          };
          const addressLabel =
            place.formattedAddress || place.displayName || '';
          callbackRef.current(nextCoords, addressLabel);

          if (map) {
            if (place.viewport) {
              map.fitBounds(place.viewport);
            } else {
              map.panTo(nextCoords);
              map.setZoom(16);
            }
          }
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    autocompleteEl.addEventListener('gmp-select', handlePlaceSelect);
    host.appendChild(autocompleteEl);

    return () => {
      autocompleteEl.removeEventListener('gmp-select', handlePlaceSelect);
      host.innerHTML = '';
    };
  }, [placesLib, map]);

  return (
    <div
      ref={hostRef}
      className="w-full overflow-hidden rounded-xl border border-[#D8CBBF] bg-white shadow-xs"
    />
  );
}

/**
 * Interactive Google Map location picker + preview powered by @vis.gl/react-google-maps.
 * Supports Places Autocomplete (New), click-to-drop-pin, browser geolocation, and external Google Maps link.
 */
export function DeliveryMapPicker({
  coordinates,
  onSelectLocation,
  showSearch = false,
  heightClass = 'h-52 sm:h-60',
  mapIdKey,
}: DeliveryMapPickerProps) {
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const hasApiKey = Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Location services are not available in this browser.');
      return;
    }
    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onSelectLocation({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
      },
      () => {
        setLocating(false);
        setGeoError('Could not access your GPS location. Tap anywhere on the map to pin.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;

  return (
    <div className="space-y-2.5">
      {showSearch && hasApiKey && (
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-[#D8CBBF]">
            Search your street or landmark, or tap directly on the map:
          </p>
          <PlaceSearchBox
            onSelectPlace={(coords, addr) => {
              onSelectLocation(coords, addr);
            }}
          />
        </div>
      )}

      {hasApiKey ? (
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-[#3E3027] bg-[#241C18] ${heightClass}`}
        >
          <GoogleMap
            key={mapIdKey}
            mapId="DEMO_MAP_ID"
            defaultCenter={coordinates}
            defaultZoom={15}
            gestureHandling="greedy"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            fullscreenControl={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            onClick={(e) => {
              const latLng = e.detail.latLng;
              if (!latLng) return;
              onSelectLocation({
                lat: Number(latLng.lat.toFixed(6)),
                lng: Number(latLng.lng.toFixed(6)),
              });
            }}
            className="h-full w-full"
          >
            <MapCameraSync coordinates={coordinates} />
            <AdvancedMarker position={coordinates} title="Selected Delivery Location">
              <Pin
                background="#EA580C"
                borderColor="#140F0C"
                glyphColor="#FACC15"
                scale={1.15}
              />
            </AdvancedMarker>
          </GoogleMap>
        </div>
      ) : (
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#4A3A30] bg-[#1F1814] p-4 text-center ${heightClass}`}
        >
          <MapPin className="mb-1.5 h-6 w-6 text-[#EA580C]" aria-hidden="true" />
          <p className="text-xs font-bold text-[#F5EFE8]">Google Map Preview Unavailable</p>
          <p className="mt-0.5 max-w-xs text-[11px] text-[#A89B91]">
            Configure your Google Maps API key or open Google Maps in a new tab to pick your spot.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={locating}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3E3027] bg-[#241C18] px-3 py-1 font-bold text-[#F5EFE8] transition-colors hover:border-[#EA580C] hover:text-[#FACC15] disabled:opacity-60"
          >
            <LocateFixed className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
            <span>{locating ? 'Locating...' : 'Use My Location'}</span>
          </button>

          <a
            href={externalMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[#3E3027] bg-[#241C18] px-3 py-1 font-bold text-[#D8CBBF] transition-colors hover:border-[#FACC15] hover:text-[#FACC15]"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <span className="font-mono text-[11px] font-semibold text-[#A89B91] tabular-nums">
          Pin: {coordinates.lat.toFixed(5)}, {coordinates.lng.toFixed(5)}
        </span>
      </div>

      {geoError && (
        <p className="text-[11px] font-semibold text-[#FCA5A5]">{geoError}</p>
      )}
    </div>
  );
}
