import { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';

interface DestinationMapProps {
  name: string;
  region: string;
  lat: number;
  lng: number;
}

export function DestinationMap({ name, region, lat, lng }: DestinationMapProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="w-full h-72 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        center={{ lat, lng }}
        zoom={11}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={{ lat, lng }}
          title={`${name} Coach & Bus Hire Hub`}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin background="#1d4ed8" borderColor="#1e3a8a" glyphColor="#ffffff" />
        </AdvancedMarker>
        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
            <div className="text-xs text-slate-800 pr-2">
              <p className="font-semibold text-slate-900">{name} Operations Coverage</p>
              <p className="text-slate-600 mt-0.5">{region}</p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}
