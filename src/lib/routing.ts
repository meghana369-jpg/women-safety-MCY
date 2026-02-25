// Uses free OSRM demo server for routing
const OSRM_BASE = "https://router.project-osrm.org/route/v1/driving";

export interface RouteStep {
  instruction: string;
  distance: number; // meters
  duration: number; // seconds
  maneuver: { type: string; modifier?: string };
}

export interface RouteResult {
  coordinates: [number, number][];
  steps: RouteStep[];
  totalDistance: number; // meters
  totalDuration: number; // seconds
}

export async function fetchRoute(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
): Promise<RouteResult> {
  const url = `${OSRM_BASE}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson&steps=true`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Routing failed");
  const data = await res.json();
  if (!data.routes?.length) throw new Error("No route found");

  const route = data.routes[0];
  const coordinates: [number, number][] = route.geometry.coordinates.map(
    (c: [number, number]) => [c[1], c[0]] // GeoJSON is [lng, lat], Leaflet wants [lat, lng]
  );

  const steps: RouteStep[] = route.legs[0].steps.map((s: any) => ({
    instruction: buildInstruction(s.maneuver),
    distance: s.distance,
    duration: s.duration,
    maneuver: s.maneuver,
  }));

  return {
    coordinates,
    steps,
    totalDistance: route.distance,
    totalDuration: route.duration,
  };
}

function buildInstruction(maneuver: { type: string; modifier?: string }): string {
  const { type, modifier } = maneuver;
  const mod = modifier ? ` ${modifier}` : "";
  switch (type) {
    case "depart": return "Start driving";
    case "arrive": return "You have arrived";
    case "turn": return `Turn${mod}`;
    case "new name": return `Continue onto new road`;
    case "merge": return `Merge${mod}`;
    case "fork": return `Take the${mod} fork`;
    case "roundabout": return `Enter roundabout, exit${mod}`;
    case "rotary": return `Enter rotary`;
    case "end of road": return `At end of road, turn${mod}`;
    case "continue": return `Continue${mod}`;
    default: return `${type}${mod}`;
  }
}

export function formatDistance(meters: number): string {
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${Math.round(meters)} m`;
}

export function formatDuration(seconds: number): string {
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

export function distanceBetween(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  // Haversine in meters
  const R = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}
