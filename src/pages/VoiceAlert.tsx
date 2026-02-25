import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Mic, MicOff, Send, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const VoiceAlert = () => {
  const navigate = useNavigate();
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const toggleRecording = () => {
    if (recording) {
      setRecording(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      setRecording(true);
      setElapsed(0);
      intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    }
  };

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const sendAlert = () => {
    setRecording(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    alert("🚨 Voice alert sent to emergency contacts with your location!");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-5 pt-5">
        <button onClick={() => navigate("/dashboard")} className="mb-4"><ArrowLeft className="w-6 h-6 text-foreground" /></button>
      </div>

      <div className="flex flex-col items-center px-5 pt-8">
        <h1 className="text-3xl font-display font-extrabold text-primary mb-3">EMERGENCY Voice Alert</h1>
        <p className="text-muted-foreground text-center mb-3">Recording will start automatically and send to emergency contacts</p>
        <p className="text-primary text-sm mb-10">📍 Location ready</p>

        <motion.div animate={recording ? { scale: [1, 1.1, 1] } : {}} transition={{ repeat: Infinity, duration: 1 }}>
          <Mic className={`w-20 h-20 ${recording ? "text-primary" : "text-muted-foreground"}`} />
        </motion.div>

        <p className="text-6xl font-mono font-bold text-foreground mt-8 mb-2">{fmt(elapsed)}</p>
        <p className="text-muted-foreground mb-10">{recording ? "Recording..." : "Ready to record"}</p>

        <div className="w-full space-y-3">
          <button onClick={toggleRecording}
            className={`w-full font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3 ${recording ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"}`}>
            {recording ? <><MicOff className="w-6 h-6" /> STOP RECORDING</> : <><Mic className="w-6 h-6" /> START RECORDING</>}
          </button>
          {recording && (
            <button onClick={sendAlert} className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-3">
              <Send className="w-6 h-6" /> SEND TO EMERGENCY CONTACTS
            </button>
          )}
          <button onClick={() => { setRecording(false); if (intervalRef.current) clearInterval(intervalRef.current); setElapsed(0); }}
            className="w-full border-2 border-destructive text-destructive font-bold text-lg py-4 rounded-xl">
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceAlert;
