import { ArrowLeft, Shield, AlertTriangle, Eye, MapPin, Phone as PhoneIcon, Users, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const tips = [
  { icon: AlertTriangle, title: "Trust Your Instincts", desc: "If something feels wrong, leave immediately. Your gut feeling is your best defense." },
  { icon: MapPin, title: "Share Your Location", desc: "Always share your live location with trusted contacts when traveling alone." },
  { icon: PhoneIcon, title: "Keep Emergency Numbers Ready", desc: "Save police, ambulance, and women's helpline numbers on speed dial." },
  { icon: Eye, title: "Stay Aware", desc: "Avoid using headphones or being distracted by your phone in unfamiliar areas." },
  { icon: Users, title: "Walk in Groups", desc: "Try to walk with others, especially at night. There's safety in numbers." },
  { icon: Lock, title: "Secure Your Home", desc: "Always lock doors and windows. Don't open for strangers." },
  { icon: Shield, title: "Learn Self-Defense", desc: "Take a self-defense class. Even basic techniques can save your life." },
];

const SafetyTips = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="header-gradient px-4 py-5 text-primary-foreground">
        <button onClick={() => navigate("/dashboard")} className="mb-2"><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-2xl font-display font-extrabold">Safety Tips</h1>
        <p className="text-sm opacity-80">Stay informed, stay safe</p>
      </div>

      <div className="px-4 py-4 space-y-3">
        {tips.map((tip, i) => (
          <motion.div key={tip.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className="bg-card rounded-2xl p-5 shadow-sm flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <tip.icon className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-display font-bold text-foreground mb-1">{tip.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SafetyTips;
