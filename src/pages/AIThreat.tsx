import { ArrowLeft, Brain, Activity, Volume2, Smartphone, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { motion } from "framer-motion";

const AIThreat = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    screamDetection: true,
    shakeDetection: true,
    movementDetection: true,
    rapidLocationChange: false,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const detectors = [
    { key: "screamDetection" as const, icon: Volume2, label: "Scream Detection", desc: "Uses microphone to detect screaming or distress sounds and auto-triggers SOS.", status: "Active" },
    { key: "shakeDetection" as const, icon: Smartphone, label: "Sudden Shake Detection", desc: "Detects violent shaking of the phone indicating a struggle or emergency.", status: "Active" },
    { key: "movementDetection" as const, icon: Activity, label: "Abnormal Movement Detection", desc: "Monitors unusual movement patterns like running or being dragged.", status: "Active" },
    { key: "rapidLocationChange" as const, icon: MapPin, label: "Rapid Location Change", desc: "Alerts when location changes rapidly (possible abduction scenario).", status: "Inactive" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">AI Threat Detection</h1>
        <p className="text-sm opacity-80">ML-powered automatic safety monitoring</p>
      </div>

      <div className="px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-sm mb-6 text-center">
          <Brain className="w-16 h-16 text-primary mx-auto mb-3" />
          <h2 className="font-display font-bold text-foreground text-lg mb-2">AI Protection Status</h2>
          <p className="text-sm text-muted-foreground mb-4">AI continuously monitors your environment and automatically triggers SOS if a threat is detected.</p>
          <span className="inline-block bg-success/20 text-success font-bold text-sm px-4 py-1.5 rounded-full">
            ● AI Monitoring Active
          </span>
        </motion.div>

        <h3 className="font-display font-bold text-foreground mb-4">Detection Modules</h3>
        <div className="space-y-3">
          {detectors.map((d, i) => (
            <motion.div key={d.key} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <d.icon className="w-6 h-6 text-primary" />
                  <span className="font-display font-bold text-foreground">{d.label}</span>
                </div>
                <Switch checked={settings[d.key]} onCheckedChange={() => toggle(d.key)} />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIThreat;
