import { ArrowLeft, MapPin, Navigation, Share2, ShieldAlert, Circle, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline, Circle as LeafletCircle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { distanceBetween } from "@/lib/routing";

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

function RecenterMap({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => { map.setView([lat, lng], 15); }, [lat, lng, map]);
  return null;
}

const SAFE_ZONE_OPTIONS = [200, 500, 1000, 2000]; // meters

const LiveLocation = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [trail, setTrail] = useState<[number, number][]>([]);
  const [sharing, setSharing] = useState(false);
  const [error, setError] = useState("");
  const watchId = useRef<number | null>(null);

  // Geo-fencing state
  const [safeZoneCenter, setSafeZoneCenter] = useState<{ lat: number; lng: number } | null>(null);
  const [safeZoneRadius, setSafeZoneRadius] = useState(500); // meters
  const [safeZoneActive, setSafeZoneActive] = useState(false);
  const [outsideZone, setOutsideZone] = useState(false);
  const alertShownRef = useRef(false);

  useEffect(() => {
    if (!navigator.geolocation) { setError("Geolocation not supported"); return; }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);
        setTrail([[coords.lat, coords.lng]]);
      },
      () => setError("Unable to get location. Please enable GPS.")
    );
  }, []);

  // Geo-fence check
  const checkGeoFence = useCallback((coords: { lat: number; lng: number }) => {
    if (!safeZoneActive || !safeZoneCenter) return;
    const dist = distanceBetween(coords, safeZoneCenter);
    const isOutside = dist > safeZoneRadius;
    setOutsideZone(isOutside);
    if (isOutside && !alertShownRef.current) {
      alertShownRef.current = true;
      alert("🚨 ALERT: You have left your safe zone! Emergency contacts will be notified.");
    }
    if (!isOutside) alertShownRef.current = false;
  }, [safeZoneActive, safeZoneCenter, safeZoneRadius]);

  useEffect(() => {
    if (location) checkGeoFence(location);
  }, [location, checkGeoFence]);

  const toggleSharing = () => {
    if (!sharing) {
      if (navigator.geolocation) {
        watchId.current = navigator.geolocation.watchPosition(
          pos => {
            const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            setLocation(coords);
            setTrail(prev => [...prev, [coords.lat, coords.lng]]);
          },
          () => {},
          { enableHighAccuracy: true, maximumAge: 5000 }
        );
      }
      alert("📍 Live location sharing started with your emergency contacts!");
    } else {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    }
    setSharing(!sharing);
  };

  const activateSafeZone = () => {
    if (!location) return;
    setSafeZoneCenter({ ...location });
    setSafeZoneActive(true);
    alertShownRef.current = false;
    setOutsideZone(false);
  };

  const deactivateSafeZone = () => {
    setSafeZoneActive(false);
    setSafeZoneCenter(null);
    setOutsideZone(false);
  };

  const shareVia = (method: string) => {
    if (!location) return;
    const url = `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lng}#map=17/${location.lat}/${location.lng}`;
    const text = `🚨 Emergency! I'm sharing my live location: ${url}`;
    if (method === "sms") window.open(`sms:?body=${encodeURIComponent(text)}`);
    else window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Live Location</h1>
        <p className="text-sm opacity-80">Real-time GPS tracking & geo-fencing</p>
      </div>

      <div className="px-4 py-4">
        {/* Geo-fence alert banner */}
        {outsideZone && (
          <div className="bg-destructive text-destructive-foreground rounded-2xl p-4 mb-4 flex items-center gap-3 animate-pulse">
            <ShieldAlert className="w-6 h-6 flex-shrink-0" />
            <div>
              <p className="font-bold text-sm">⚠ OUTSIDE SAFE ZONE</p>
              <p className="text-xs opacity-90">You have left your designated safe area!</p>
            </div>
          </div>
        )}

        {/* Live Map */}
        <div className="w-full h-72 rounded-2xl overflow-hidden shadow-sm mb-4 border border-border">
          {location ? (
            <MapContainer center={[location.lat, location.lng]} zoom={15} className="w-full h-full" zoomControl={false}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[location.lat, location.lng]} icon={userIcon}>
                <Popup>📍 You are here</Popup>
              </Marker>
              {trail.length > 1 && (
                <Polyline positions={trail} pathOptions={{ color: "#FF1493", weight: 4, opacity: 0.7 }} />
              )}
              {safeZoneActive && safeZoneCenter && (
                <LeafletCircle
                  center={[safeZoneCenter.lat, safeZoneCenter.lng]}
                  radius={safeZoneRadius}
                  pathOptions={{
                    color: outsideZone ? "#ef4444" : "#22c55e",
                    fillColor: outsideZone ? "#ef4444" : "#22c55e",
                    fillOpacity: 0.1,
                    weight: 3,
                    dashArray: "8 4",
                  }}
                />
              )}
              <RecenterMap lat={location.lat} lng={location.lng} />
            </MapContainer>
          ) : (
            <div className="w-full h-full bg-card flex items-center justify-center">
              {error ? (
                <p className="text-destructive text-sm px-4 text-center">{error}</p>
              ) : (
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-primary mx-auto mb-2 animate-pulse" />
                  <p className="text-muted-foreground text-sm">Getting your location...</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Coordinates */}
        {location && (
          <div className="bg-card rounded-2xl p-4 shadow-sm mb-4 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">Current Coordinates</p>
              <p className="font-mono text-sm text-foreground">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</p>
            </div>
          </div>
        )}

        {/* Geo-Fencing */}
        <div className="bg-card rounded-2xl p-5 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <ShieldAlert className={`w-6 h-6 ${safeZoneActive ? "text-success" : "text-muted-foreground"}`} />
              <div>
                <span className="font-display font-bold text-foreground">Safe Zone</span>
                {safeZoneActive && <span className="ml-2 text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">Active</span>}
              </div>
            </div>
            {safeZoneActive && (
              <button onClick={deactivateSafeZone} className="text-muted-foreground hover:text-destructive">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {safeZoneActive
              ? `Monitoring area: ${safeZoneRadius >= 1000 ? `${(safeZoneRadius / 1000).toFixed(1)} km` : `${safeZoneRadius} m`} radius. You'll be alerted if you leave this zone.`
              : "Set a safe zone around your current location. Get alerts if you leave it."}
          </p>
          {!safeZoneActive ? (
            <>
              <div className="flex gap-2 mb-3 flex-wrap">
                {SAFE_ZONE_OPTIONS.map(r => (
                  <button key={r} onClick={() => setSafeZoneRadius(r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      safeZoneRadius === r
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}>
                    {r >= 1000 ? `${r / 1000} km` : `${r} m`}
                  </button>
                ))}
              </div>
              <button onClick={activateSafeZone} disabled={!location}
                className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl disabled:opacity-50">
                SET SAFE ZONE HERE
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Circle className="w-4 h-4 text-success" />
              <span>Center: {safeZoneCenter?.lat.toFixed(4)}, {safeZoneCenter?.lng.toFixed(4)}</span>
            </div>
          )}
        </div>

        {/* Live Tracking */}
        <div className="bg-card rounded-2xl p-5 shadow-sm mb-4">
          <div className="flex items-center gap-3 mb-3">
            <Navigation className={`w-6 h-6 ${sharing ? "text-success" : "text-muted-foreground"}`} />
            <div>
              <span className="font-display font-bold text-foreground">Live Tracking</span>
              {sharing && <span className="ml-2 text-xs bg-success/20 text-success px-2 py-0.5 rounded-full">Active</span>}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {sharing
              ? "Your route is being tracked and shared in real-time."
              : "Start live GPS tracking to record your route and share with emergency contacts."}
          </p>
          <button onClick={toggleSharing}
            className={`w-full font-bold py-3 rounded-xl transition-colors ${sharing ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"}`}>
            {sharing ? "STOP TRACKING" : "START LIVE TRACKING"}
          </button>
        </div>

        {/* Quick Share */}
        <div className="bg-card rounded-2xl p-5 shadow-sm">
          <h3 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
            <Share2 className="w-5 h-5" /> Quick Share
          </h3>
          <button onClick={() => shareVia("sms")}
            className="w-full bg-accent text-accent-foreground font-semibold py-3 rounded-xl mb-2">
            📱 Share Location via SMS
          </button>
          <button onClick={() => shareVia("whatsapp")}
            className="w-full bg-accent text-accent-foreground font-semibold py-3 rounded-xl">
            💬 Share Location via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveLocation;
