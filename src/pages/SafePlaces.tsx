import { ArrowLeft, Building2, Cross, Shield, Navigation2, Clock, X, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { fetchRoute, formatDistance, formatDuration, type RouteResult, type RouteStep } from "@/lib/routing";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const userIcon = new L.Icon({
  iconUrl: "https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34],
});

const blueIcon = new L.Icon({
  iconUrl: "https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34],
});

const greenIcon = new L.Icon({
  iconUrl: "https://cdn.rawgit.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34],
});

const placesData = [
  { icon: Building2, name: "Nearest Police Station", type: "Police", color: "text-info", offset: [0.004, 0.003], mapIcon: blueIcon },
  { icon: Cross, name: "City Hospital", type: "Hospital", color: "text-primary", offset: [-0.003, 0.005], mapIcon: greenIcon },
  { icon: Shield, name: "Women's Shelter", type: "Safe Zone", color: "text-success", offset: [0.006, -0.002], mapIcon: greenIcon },
  { icon: Building2, name: "Central Police Station", type: "Police", color: "text-info", offset: [-0.008, 0.01], mapIcon: blueIcon },
  { icon: Cross, name: "Government Hospital", type: "Hospital", color: "text-primary", offset: [0.01, -0.006], mapIcon: greenIcon },
  { icon: Shield, name: "Community Center", type: "Safe Zone", color: "text-success", offset: [-0.005, -0.008], mapIcon: greenIcon },
];

function FitRoute({ route }: { route: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (route.length > 1) {
      const bounds = L.latLngBounds(route.map(c => L.latLng(c[0], c[1])));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [route, map]);
  return null;
}

function FitBounds({ bounds }: { bounds: L.LatLngBoundsExpression }) {
  const map = useMap();
  useEffect(() => { map.fitBounds(bounds, { padding: [30, 30] }); }, [bounds, map]);
  return null;
}

function getManeuverIcon(type: string): string {
  switch (type) {
    case "depart": return "🚶";
    case "arrive": return "🏁";
    case "turn": return "↪️";
    case "fork": return "🔀";
    case "roundabout": case "rotary": return "🔄";
    case "merge": return "🔗";
    default: return "➡️";
  }
}

const SafePlaces = () => {
  const navigate = useNavigate();
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [activeRoute, setActiveRoute] = useState<RouteResult | null>(null);
  const [activePlace, setActivePlace] = useState<string | null>(null);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      pos => setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setUserLoc({ lat: 28.6139, lng: 77.2090 })
    );
  }, []);

  const places = placesData.map(p => {
    const lat = (userLoc?.lat ?? 28.6139) + p.offset[0];
    const lng = (userLoc?.lng ?? 77.2090) + p.offset[1];
    const dist = Math.sqrt(p.offset[0] ** 2 + p.offset[1] ** 2) * 111;
    return { ...p, lat, lng, distance: `${dist.toFixed(1)} km` };
  });

  const bounds: L.LatLngBoundsExpression = userLoc
    ? [[userLoc.lat - 0.015, userLoc.lng - 0.015], [userLoc.lat + 0.015, userLoc.lng + 0.015]]
    : [[28.60, 77.19], [28.63, 77.22]];

  const navigateToPlace = async (name: string, lat: number, lng: number) => {
    if (!userLoc) return;
    setLoadingRoute(true);
    setActivePlace(name);
    try {
      const route = await fetchRoute(userLoc, { lat, lng });
      setActiveRoute(route);
      setShowSteps(false);
    } catch {
      alert("Could not fetch route. Please try again.");
    } finally {
      setLoadingRoute(false);
    }
  };

  const clearRoute = () => {
    setActiveRoute(null);
    setActivePlace(null);
    setShowSteps(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Nearby Safe Places</h1>
        <p className="text-sm opacity-80">Police stations, hospitals & safe zones</p>
      </div>

      {/* Route summary bar */}
      <AnimatePresence>
        {activeRoute && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="mx-4 mt-3 bg-primary text-primary-foreground rounded-2xl p-4 overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Navigation2 className="w-5 h-5" />
                <span className="font-bold text-sm truncate max-w-[180px]">{activePlace}</span>
              </div>
              <button onClick={clearRoute}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex items-center gap-4 text-xs opacity-90">
              <span className="flex items-center gap-1"><Navigation2 className="w-3 h-3" /> {formatDistance(activeRoute.totalDistance)}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDuration(activeRoute.totalDuration)}</span>
              <span>{activeRoute.steps.length} steps</span>
            </div>
            <button onClick={() => setShowSteps(!showSteps)}
              className="mt-2 w-full bg-primary-foreground/20 text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1">
              {showSteps ? "Hide Directions" : "Show Turn-by-Turn Directions"}
              <ChevronRight className={`w-3 h-3 transition-transform ${showSteps ? "rotate-90" : ""}`} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Turn-by-turn directions */}
      <AnimatePresence>
        {showSteps && activeRoute && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="mx-4 mt-2 bg-card rounded-2xl shadow-sm overflow-hidden border border-border">
            <div className="max-h-48 overflow-y-auto divide-y divide-border">
              {activeRoute.steps.filter(s => s.distance > 0).map((step, i) => (
                <div key={i} className="flex items-start gap-3 px-4 py-3">
                  <span className="text-lg flex-shrink-0 mt-0.5">{getManeuverIcon(step.maneuver.type)}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">{step.instruction}</p>
                    <p className="text-xs text-muted-foreground">{formatDistance(step.distance)} • {formatDuration(step.duration)}</p>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono flex-shrink-0">{i + 1}</span>
                </div>
              ))}
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="text-lg">🏁</span>
                <p className="text-sm font-bold text-success">You have arrived!</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map */}
      <div className={`mx-4 ${activeRoute ? "mt-2" : "mt-4"} h-56 rounded-2xl overflow-hidden shadow-sm border border-border`}>
        {userLoc ? (
          <MapContainer center={[userLoc.lat, userLoc.lng]} zoom={14} className="w-full h-full" zoomControl={false}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[userLoc.lat, userLoc.lng]} icon={userIcon}>
              <Popup>📍 You are here</Popup>
            </Marker>
            {places.map(p => (
              <Marker key={p.name} position={[p.lat, p.lng]} icon={p.mapIcon}>
                <Popup>{p.type}: {p.name}<br />{p.distance} away</Popup>
              </Marker>
            ))}
            {activeRoute ? (
              <>
                <Polyline positions={activeRoute.coordinates} pathOptions={{ color: "#FF1493", weight: 5, opacity: 0.8 }} />
                <FitRoute route={activeRoute.coordinates} />
              </>
            ) : (
              <FitBounds bounds={bounds} />
            )}
          </MapContainer>
        ) : (
          <div className="w-full h-full bg-card flex items-center justify-center">
            <p className="text-muted-foreground text-sm animate-pulse">Loading map...</p>
          </div>
        )}
      </div>

      {/* Places list */}
      <div className="px-4 py-4 space-y-3">
        {places.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className={`bg-card rounded-2xl p-5 shadow-sm flex items-center gap-4 transition-all ${activePlace === p.name ? "ring-2 ring-primary" : ""}`}>
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <p.icon className={`w-6 h-6 ${p.color}`} />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-foreground">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.type} • {p.distance} away</p>
            </div>
            <button
              onClick={() => navigateToPlace(p.name, p.lat, p.lng)}
              disabled={loadingRoute}
              className="bg-primary text-primary-foreground text-xs font-bold px-3 py-2 rounded-lg disabled:opacity-50 flex items-center gap-1">
              {loadingRoute && activePlace === p.name ? (
                <span className="animate-spin">⏳</span>
              ) : (
                <Navigation2 className="w-3 h-3" />
              )}
              Route
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SafePlaces;
