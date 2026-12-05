import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';

function serializeEndpoint(v) {
  if (typeof v === 'string') return v.trim();
  return `${v.lat},${v.lng}`;
}

function RouteOverlay({ origin, destination, intermediates, onMetrics }) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');

  const polylinesRef = useRef([]);
  const lastFetchedKeyRef = useRef(null);
  const inFlightRef = useRef(null);
  const originRef = useRef(origin);
  const destinationRef = useRef(destination);
  const intermediatesRef = useRef(intermediates);
  const onMetricsRef = useRef(onMetrics);

  useEffect(() => {
    originRef.current = origin;
    destinationRef.current = destination;
    intermediatesRef.current = intermediates;
    onMetricsRef.current = onMetrics;
  });

  const [statusMessage, setStatusMessage] = useState(null);

  const originKey = serializeEndpoint(origin);
  const destKey = serializeEndpoint(destination);
  const interKey = (intermediates ?? []).map((s) => s.trim()).filter(Boolean).join('|');

  useEffect(() => {
    if (!originKey || !destKey || originKey.length < 3 || destKey.length < 3) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;
      inFlightRef.current = null;
      setStatusMessage(null);
      onMetricsRef.current?.(null);
      return;
    }

    if (!routesLib || !map) return;

    const requestKey = `${originKey}->${interKey}->${destKey}`;
    if (lastFetchedKeyRef.current === requestKey) {
      polylinesRef.current.forEach((p) => {
        if (p.getMap() !== map) p.setMap(map);
      });
      return;
    }

    let cancelled = false;
    let activePromise;

    if (inFlightRef.current?.key === requestKey) {
      activePromise = inFlightRef.current.promise;
    } else {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      lastFetchedKeyRef.current = null;

      const waypointList = (intermediatesRef.current ?? [])
        .map((s) => s.trim())
        .filter((s) => s.length >= 3);

      const request = {
        origin: originRef.current,
        destination: destinationRef.current,
        ...(waypointList.length > 0
          ? { intermediates: waypointList.map((location) => ({ location })) }
          : {}),
        travelMode: 'DRIVING',
        fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
      };

      activePromise = routesLib.Route.computeRoutes(request);
      inFlightRef.current = { key: requestKey, promise: activePromise };
    }

    setStatusMessage('Calculating UK coach route...');

    activePromise
      .then(({ routes }) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;

        if (!routes || routes.length === 0) {
          setStatusMessage('Route preview unavailable for these entries.');
          onMetricsRef.current?.(null);
          return;
        }

        const primaryRoute = routes[0];
        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline) => {
          polyline.setOptions({
            strokeColor: '#1d4ed8',
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        const distanceKm = Math.round(((primaryRoute.distanceMeters ?? 0) / 1000) * 10) / 10;
        const durationMin = Math.round((primaryRoute.durationMillis ?? 0) / 60000);
        setStatusMessage(null);
        onMetricsRef.current?.({ distanceKm, durationMin });
      })
      .catch((err) => {
        if (cancelled) return;
        if (inFlightRef.current?.key === requestKey) inFlightRef.current = null;
        lastFetchedKeyRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('OVER_QUERY_LIMIT')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setStatusMessage('Interactive route preview is temporarily unavailable.');
        onMetricsRef.current?.(null);
      });

    return () => {
      cancelled = true;
    };
  }, [routesLib, map, originKey, destKey, interKey]);

  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  if (!statusMessage) return null;

  return (
    <div className="absolute bottom-3 left-3 z-10 bg-white/95 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-700 shadow-sm">
      {statusMessage}
    </div>
  );
}

export function RoutePreviewMap({
  pickupLabel,
  destinationLabel,
  pickupCoords,
  destinationCoords,
  intermediates,
  defaultCenter = { lat: 52.8, lng: -1.7 },
  defaultZoom = 6,
  heightClassName = 'h-72',
  onRouteMetrics,
}) {
  const origin = pickupCoords ?? pickupLabel;
  const destination = destinationCoords ?? destinationLabel;

  return (
    <div className={`relative w-full ${heightClassName} rounded-xl overflow-hidden border border-slate-200 bg-slate-100`}>
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={defaultCenter}
        defaultZoom={defaultZoom}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        streetViewControl={false}
        mapTypeControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        {pickupCoords && (
          <AdvancedMarker position={pickupCoords} title={pickupLabel || 'Pickup Location'}>
            <Pin background="#1d4ed8" borderColor="#1e3a8a" glyphColor="#ffffff" />
          </AdvancedMarker>
        )}
        {destinationCoords && (
          <AdvancedMarker position={destinationCoords} title={destinationLabel || 'Destination'}>
            <Pin background="#0f172a" borderColor="#020617" glyphColor="#ffffff" />
          </AdvancedMarker>
        )}
        <RouteOverlay
          origin={origin}
          destination={destination}
          intermediates={intermediates}
          onMetrics={onRouteMetrics}
        />
      </GoogleMap>
    </div>
  );
}
