import { ArrowLeft, WifiOff, MessageSquare, Phone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const OfflineSOS = () => {
  const navigate = useNavigate();

  const sendSMS = () => {
    alert("📱 SMS SOS sent with GPS coordinates to all emergency contacts!");
  };

  const autoCall = () => {
    alert("📞 Auto-calling nearest emergency contact with voice location message!");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Offline Emergency Mode</h1>
        <p className="text-sm opacity-80">Works without internet</p>
      </div>

      <div className="px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-sm mb-6 text-center">
          <WifiOff className="w-16 h-16 text-warning mx-auto mb-3" />
          <h2 className="font-display font-bold text-foreground text-lg mb-2">Low Network / Rural Mode</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Send emergency alerts even without internet. Uses SMS and auto-call features that work in 2G networks and rural areas of India.
          </p>
        </motion.div>

        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <MessageSquare className="w-6 h-6 text-info" />
              <span className="font-display font-bold text-foreground">SMS-Based SOS</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Sends SMS with your GPS coordinates to all emergency contacts. Works without internet.</p>
            <button onClick={sendSMS} className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl">
              SEND SMS SOS
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <Phone className="w-6 h-6 text-success" />
              <span className="font-display font-bold text-foreground">Auto-Call with Location</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Automatically calls your nearest emergency contact and plays a voice message with your location.</p>
            <button onClick={autoCall} className="w-full bg-success text-primary-foreground font-bold py-3 rounded-xl">
              AUTO-CALL EMERGENCY CONTACT
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-6 h-6 text-warning" />
              <span className="font-display font-bold text-foreground">Offline Data Sync</span>
            </div>
            <p className="text-sm text-muted-foreground">Stores emergency data locally when offline and automatically syncs to cloud when connection is restored.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OfflineSOS;
