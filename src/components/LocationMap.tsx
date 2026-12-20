import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { getFullAddress, SHOP_CONFIG } from '../data/tailorData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function TailorStudioMarker() {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={SHOP_CONFIG.mapCenter}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={SHOP_CONFIG.brandName}
      >
        <Pin background="#0A0A0A" borderColor="#C6A15B" glyphColor="#C6A15B" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="text-[#141414] pr-2">
            <p className="font-semibold text-sm">{SHOP_CONFIG.brandName}</p>
            <p className="text-xs text-[#4A4A4A] mt-0.5">
              {SHOP_CONFIG.addressLine1}, {SHOP_CONFIG.cityRegion}
            </p>
            <p className="text-xs text-[#6B6B6B] mt-1">{SHOP_CONFIG.hours}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationMap() {
  const fullAddress = getFullAddress();
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  return (
    <div className="border border-[#DEDAD0] bg-white">
      <div className="relative h-[280px] sm:h-[320px] w-full bg-[#EFECE5]">
        {MAPS_API_KEY ? (
          <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']}>
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={SHOP_CONFIG.mapCenter}
              defaultZoom={15}
              gestureHandling="cooperative"
              disableDefaultUI={false}
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="h-full w-full"
            >
              <TailorStudioMarker />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#F4F2EC]">
            <MapPin className="w-7 h-7 text-[#8B6A2C] mb-2.5" strokeWidth={1.5} />
            <p className="font-display text-xl font-semibold text-[#0A0A0A]">
              {SHOP_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs text-[#575757] max-w-xs">
              {fullAddress}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B6A2C] hover:text-[#0A0A0A] underline underline-offset-4"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-[#EAE6DC] bg-[#FAFAF8]">
        <span className="text-xs text-[#4A4A4A]">
          {fullAddress}
        </span>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6A2C] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
