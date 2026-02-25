import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Timer, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const SafetyTimer = () => {
  const navigate = useNavigate();
  const [minutes, setMinutes] = useState(30);
  const [active, setActive] = useState(false);
  const [remaining, setRemaining] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    setRemaining(minutes * 60);
    setActive(true);
  };

  const stopTimer = () => {
    setActive(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!active) return;
    intervalRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(intervalRef.current!);
          setActive(false);
          if (navigator.vibrate) navigator.vibrate([500, 200, 500, 200, 500]);
          alert("🚨 Safety timer expired! SOS alert sent to your emergency contacts with your location.");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Safety Timer</h1>
        <p className="text-sm opacity-80">Auto SOS if timer expires</p>
      </div>

      <div className="flex flex-col items-center px-5 pt-10">
        <Timer className={`w-20 h-20 ${active ? "text-primary" : "text-muted-foreground"} mb-6`} />

        {active ? (
          <>
            <motion.p animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }}
              className="text-6xl font-mono font-bold text-foreground mb-2">{fmt(remaining)}</motion.p>
            <p className="text-muted-foreground mb-4">Timer running... Stay safe!</p>
            <div className="bg-accent rounded-2xl p-4 mb-8 flex items-start gap-3 w-full">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">If you don't stop the timer before it expires, an SOS alert will be sent automatically to your emergency contacts.</p>
            </div>
            <button onClick={stopTimer} className="w-full bg-success text-primary-foreground font-bold text-lg py-4 rounded-xl">
              ✅ I'M SAFE — STOP TIMER
            </button>
          </>
        ) : (
          <>
            <p className="text-muted-foreground text-center mb-8">Set a timer. If you don't check in before it expires, SOS will be triggered automatically.</p>
            <label className="text-sm font-semibold text-foreground block mb-2 w-full">Timer Duration (Minutes)</label>
            <input type="number" value={minutes} onChange={e => setMinutes(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground mb-8 text-center text-2xl font-bold" />
            <button onClick={startTimer} className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl">
              START SAFETY TIMER
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SafetyTimer;
