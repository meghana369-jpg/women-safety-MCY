import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Features", path: "/#features" },
  { label: "About", path: "/#about" },
  { label: "How It Works", path: "/#how-it-works" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const scrollTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleClick = (path: string) => {
    setOpen(false);
    if (path.includes("#")) {
      const id = path.split("#")[1];
      scrollTo(id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-7 h-7 text-primary" />
          <span className="font-display font-extrabold text-xl text-primary">SAFE</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <button key={link.label} onClick={() => handleClick(link.path)}
              className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
              {link.label}
            </button>
          ))}
          <Link to="/dashboard"
            className="bg-primary text-primary-foreground font-bold text-sm px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Open App
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-card border-b border-border overflow-hidden">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map(link => (
                <button key={link.label} onClick={() => handleClick(link.path)}
                  className="block w-full text-left font-semibold text-foreground hover:text-primary transition-colors py-2">
                  {link.label}
                </button>
              ))}
              <Link to="/dashboard" onClick={() => setOpen(false)}
                className="block text-center bg-primary text-primary-foreground font-bold py-3 rounded-full mt-2">
                Open App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
