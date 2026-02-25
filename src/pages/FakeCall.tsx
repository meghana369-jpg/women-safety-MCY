import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const callerNames = ["Mom", "Dad", "Boss", "Sister", "Brother", "Best Friend"];

const FakeCall = () => {
  const navigate = useNavigate();
  const [callerName, setCallerName] = useState("Mom");
  const [timer, setTimer] = useState("");
  const [calling, setCalling] = useState(false);
  const [callActive, setCallActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const startFakeCall = useCallback(() => {
    const delay = parseInt(timer) || 0;
    setTimeout(() => {
      setCalling(true);
      if (navigator.vibrate) navigator.vibrate([500, 200, 500, 200, 500]);
    }, delay * 60 * 1000);
  }, [timer]);

  const answerCall = () => { setCalling(false); setCallActive(true); setElapsed(0); };
  const endCall = () => { setCalling(false); setCallActive(false); };

  useEffect(() => {
    if (!callActive) return;
    const i = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(i);
  }, [callActive]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="min-h-screen bg-background pb-24">
      <AnimatePresence>
        {calling && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/95 flex flex-col items-center justify-center text-primary-foreground">
            <p className="text-lg opacity-70 mb-2">Incoming Call</p>
            <h2 className="text-4xl font-display font-black mb-8">{callerName}</h2>
            <div className="flex gap-10">
              <button onClick={endCall} className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center">
                <Phone className="w-8 h-8 rotate-[135deg]" />
              </button>
              <button onClick={answerCall} className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                <Phone className="w-8 h-8" />
              </button>
            </div>
          </motion.div>
        )}
        {callActive && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/95 flex flex-col items-center justify-center text-primary-foreground">
            <p className="text-lg opacity-70 mb-1">On Call</p>
            <h2 className="text-4xl font-display font-black mb-4">{callerName}</h2>
            <p className="text-2xl font-mono mb-12">{fmt(elapsed)}</p>
            <button onClick={endCall} className="w-16 h-16 rounded-full bg-destructive flex items-center justify-center">
              <Phone className="w-8 h-8 rotate-[135deg]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-5 pt-5">
        <button onClick={() => navigate("/dashboard")} className="mb-4"><ArrowLeft className="w-6 h-6 text-foreground" /></button>
        <h1 className="text-3xl font-display font-extrabold text-foreground mb-8">Fake Call Setup</h1>

        <label className="text-sm font-semibold text-foreground block mb-2">Caller Name</label>
        <select value={callerName} onChange={e => setCallerName(e.target.value)} className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground mb-6">
          {callerNames.map(n => <option key={n}>{n}</option>)}
        </select>

        <label className="text-sm font-semibold text-foreground block mb-2">Timer (Minutes)</label>
        <input value={timer} onChange={e => setTimer(e.target.value)} placeholder="Enter minutes (0 for instant)" type="number"
          className="w-full bg-card border-b-2 border-primary px-4 py-3 text-foreground placeholder:text-muted-foreground mb-8" />

        <button onClick={startFakeCall} className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl shadow-lg">
          START FAKE CALL NOW
        </button>
      </div>
    </div>
  );
};

export default FakeCall;
