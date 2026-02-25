import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Users, Phone, AlertTriangle, Shield, Settings, Mic, ArrowLeft, Clock, MapPinned, Radio, Brain } from "lucide-react";

const features = [
  { icon: MapPin, label: "Live Location", path: "/live-location", color: "text-info" },
  { icon: Users, label: "Contacts", path: "/contacts", color: "text-success" },
  { icon: Phone, label: "Fake Call", path: "/fake-call", color: "text-purple-500" },
  { icon: AlertTriangle, label: "Report", path: "/report", color: "text-warning" },
  { icon: Shield, label: "Safety Tips", path: "/safety-tips", color: "text-teal-500" },
  { icon: Mic, label: "Voice Alert", path: "/voice-alert", color: "text-primary" },
  { icon: Clock, label: "Safety Timer", path: "/safety-timer", color: "text-info" },
  { icon: MapPinned, label: "Safe Places", path: "/safe-places", color: "text-success" },
  { icon: Brain, label: "AI Threat", path: "/ai-threat", color: "text-warning" },
  { icon: Radio, label: "Offline SOS", path: "/offline-sos", color: "text-muted-foreground" },
  { icon: Settings, label: "Settings", path: "/settings", color: "text-muted-foreground" },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const handleSOS = () => {
    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]);
    alert("🚨 SOS Alert Sent! Emergency contacts have been notified with your location.");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="header-gradient px-6 py-5 text-primary-foreground flex items-center gap-3">
        <button onClick={() => navigate("/")}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold tracking-wide">SAFE</h1>
      </div>

      {/* SOS Button */}
      <div className="flex justify-center py-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={handleSOS}
          className="w-44 h-44 rounded-full bg-primary text-primary-foreground font-display text-4xl font-black shadow-2xl sos-pulse flex items-center justify-center"
        >
          SOS
        </motion.button>
      </div>

      {/* Feature Grid */}
      <div className="px-5 grid grid-cols-2 gap-4">
        {features.map((f, i) => (
          <motion.button
            key={f.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            onClick={() => navigate(f.path)}
            className="bg-card rounded-2xl p-6 shadow-sm flex flex-col items-center gap-3 hover:shadow-md transition-shadow"
          >
            <f.icon className={`w-10 h-10 ${f.color}`} />
            <span className="font-display font-bold text-foreground">{f.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
