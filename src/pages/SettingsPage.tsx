import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

const SettingsPage = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    shakeToSOS: true, powerButtonSOS: true, autoRecord: true, liveLocation: true,
    biometric: false, lowBattery: true, offlineMode: true, disguiseMode: false,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const safetySettings = [
    { key: "shakeToSOS" as const, label: "Shake to SOS" },
    { key: "powerButtonSOS" as const, label: "Power Button SOS (3 clicks)" },
    { key: "autoRecord" as const, label: "Auto Record Audio/Video" },
    { key: "liveLocation" as const, label: "Live Location Sharing" },
  ];
  const appSettings = [
    { key: "biometric" as const, label: "Biometric Authentication" },
    { key: "lowBattery" as const, label: "Low Battery Alert" },
    { key: "offlineMode" as const, label: "Offline Mode (SMS only)" },
    { key: "disguiseMode" as const, label: "Disguise Mode (Fake Calc)" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-5 pt-5">
        <button onClick={() => navigate("/dashboard")} className="mb-4"><ArrowLeft className="w-6 h-6 text-foreground" /></button>
        <h1 className="text-3xl font-display font-extrabold text-foreground mb-6">Safety Settings</h1>

        <div className="space-y-1 mb-8">
          {safetySettings.map(s => (
            <div key={s.key} className="flex items-center justify-between py-4 border-b border-border">
              <span className="text-foreground font-medium">{s.label}</span>
              <Switch checked={settings[s.key]} onCheckedChange={() => toggle(s.key)} />
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-display font-extrabold text-foreground mb-4">App Settings</h2>
        <div className="space-y-1 mb-8">
          {appSettings.map(s => (
            <div key={s.key} className="flex items-center justify-between py-4 border-b border-border">
              <span className="text-foreground font-medium">{s.label}</span>
              <Switch checked={settings[s.key]} onCheckedChange={() => toggle(s.key)} />
            </div>
          ))}
        </div>

        <div className="space-y-4 pt-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors">Manage App Permissions</button>
          <br/>
          <button className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</button>
          <br/>
          <button className="text-muted-foreground hover:text-foreground transition-colors">Terms & Conditions</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
