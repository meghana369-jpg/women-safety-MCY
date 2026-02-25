import { useLocation, useNavigate } from "react-router-dom";
import { Home, MapPin, Phone, Shield, Settings } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: MapPin, label: "Location", path: "/live-location" },
  { icon: Phone, label: "Contacts", path: "/contacts" },
  { icon: Shield, label: "Tips", path: "/safety-tips" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

const BottomNav = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around py-2 z-40 safe-area-bottom">
      {navItems.map(item => {
        const active = pathname === item.path;
        return (
          <button key={item.path} onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 px-3 py-1 transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}>
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-semibold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
