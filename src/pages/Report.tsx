import { useState } from "react";
import { ArrowLeft, Camera, Image, Mic, Video } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";

const incidentTypes = ["Harassment", "Stalking", "Assault", "Domestic Violence", "Suspicious Activity", "Other"];

const Report = () => {
  const navigate = useNavigate();
  const [type, setType] = useState("Harassment");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const submit = () => {
    alert("✅ Report submitted successfully. Stay safe!");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="px-5 pt-5">
        <button onClick={() => navigate("/dashboard")} className="mb-4"><ArrowLeft className="w-6 h-6 text-foreground" /></button>
        <h1 className="text-3xl font-display font-extrabold text-foreground mb-6">Report Incident</h1>

        <label className="text-sm font-semibold text-foreground block mb-2">Incident Type</label>
        <select value={type} onChange={e => setType(e.target.value)} className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground mb-5">
          {incidentTypes.map(t => <option key={t}>{t}</option>)}
        </select>

        <label className="text-sm font-semibold text-foreground block mb-2">Location</label>
        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="Enter incident location"
          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground mb-5" />

        <label className="text-sm font-semibold text-foreground block mb-2">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe what happened..."
          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground mb-5 min-h-[120px] resize-none" />

        <label className="text-sm font-semibold text-foreground block mb-3">Evidence (Optional)</label>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {[
            { icon: Camera, label: "CAMERA", color: "bg-primary" },
            { icon: Image, label: "GALLERY", color: "bg-warning" },
            { icon: Mic, label: "RECORD AUDIO", color: "bg-purple-500" },
            { icon: Video, label: "RECORD VIDEO", color: "bg-info" },
          ].map(b => (
            <button key={b.label} className={`${b.color} text-primary-foreground font-bold py-3 rounded-lg flex items-center justify-center gap-2 text-sm`}>
              <b.icon className="w-5 h-5" /> {b.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <span className="font-semibold text-foreground">Report Anonymously</span>
          <Switch checked={anonymous} onCheckedChange={setAnonymous} />
        </div>

        {!anonymous && (
          <>
            <label className="text-sm font-semibold text-foreground block mb-2">Your Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground mb-5" />
            <label className="text-sm font-semibold text-foreground block mb-2">Phone Number</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter your phone number"
              className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground mb-5" />
          </>
        )}

        <button onClick={submit} className="w-full bg-primary text-primary-foreground font-bold text-lg py-4 rounded-xl shadow-lg">
          SUBMIT REPORT
        </button>
      </div>
    </div>
  );
};

export default Report;
