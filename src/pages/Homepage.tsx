import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield, MapPin, Users, Phone, AlertTriangle, Mic, Settings, Zap,
  Heart, Lock, Eye, Clock, Smartphone, ChevronRight, Star, CheckCircle2,
  Radio, Brain, Wifi, WifiOff, Route, MapPinned, Timer, Globe, Video,
  Bell, Activity, Fingerprint, Siren, Database, Cpu
} from "lucide-react";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-safety.jpg";

const coreFeatures = [
  { icon: Zap, title: "One-Tap SOS with Live Streaming", desc: "Single-click emergency trigger that sends live location, 10-20 sec audio recording, live camera streaming, and auto-calls the nearest emergency contact. Real-time evidence-based support.", color: "text-primary" },
  { icon: MapPin, title: "Real-Time GPS Live Tracking", desc: "Continuous location tracking using GPS. Share live location with trusted contacts, real-time route monitoring, and geo-fencing alerts when user leaves safe zone.", color: "text-info" },
  { icon: Mic, title: "Voice-Activated SOS (Hands-Free)", desc: "Trigger SOS using voice commands like 'Help me' or 'Emergency'. Works even when phone is locked — useful when you cannot access your phone physically.", color: "text-primary" },
  { icon: MapPinned, title: "Nearby Safe Places Detection", desc: "Detect and display nearby police stations, hospitals, and public safe zones with real-time distance and route guidance to the nearest safe location.", color: "text-success" },
  { icon: Users, title: "Guardian Live Monitoring Dashboard", desc: "Family members can track user live, receive movement alerts, get emergency notifications instantly via a web-based monitoring dashboard.", color: "text-info" },
  { icon: Video, title: "Auto Audio & Video Recording", desc: "Starts recording when SOS is pressed. Uploads data to cloud storage with tamper-proof backup that cannot be deleted immediately for safety.", color: "text-purple-500" },
  { icon: Brain, title: "AI-Based Threat Detection", desc: "Detects sudden phone shaking, screaming sound detection, and unusual movement patterns. Automatically triggers SOS for innovation-driven safety.", color: "text-warning" },
  { icon: WifiOff, title: "Low Network Emergency Mode", desc: "Send SMS with GPS coordinates if internet is unavailable. Works in low connectivity and rural areas with offline emergency alert features.", color: "text-muted-foreground" },
];

const additionalFeatures = [
  { icon: Phone, title: "Fake Call Feature", desc: "Simulate incoming call to escape uncomfortable situations discreetly.", color: "text-purple-500" },
  { icon: Route, title: "Safe Route Prediction (AI)", desc: "Suggests safest route based on crime data, lighting conditions, and crowd density.", color: "text-teal-500" },
  { icon: AlertTriangle, title: "Incident Reporting System", desc: "Report unsafe areas, upload images, tag location — creates a real-time safety map.", color: "text-warning" },
  { icon: Timer, title: "Timer-Based Safety Check", desc: "Set a timer (e.g., 30 minutes). If not stopped manually, auto SOS is triggered.", color: "text-primary" },
];

const indiaFeatures = [
  { icon: Siren, title: "India-Wide Emergency Integration", desc: "One-tap SOS connects directly to Police Control Room (112), Ambulance (108). Sends live GPS, user profile, emergency type — generates automated incident ticket. Government-ready.", color: "text-primary" },
  { icon: Radio, title: "Multi-Channel Backup Tracking", desc: "Primary: Internet (Cloud). Secondary: SMS-based GPS. Tertiary: Auto-call with location voice message. Ensures it works even in rural areas of India.", color: "text-info" },
  { icon: Activity, title: "AI Scream & Shake Detection", desc: "ML-powered scream detection, sudden shake detection, abnormal movement detection, rapid location change alert. If detected → Auto SOS triggered.", color: "text-warning" },
  { icon: Globe, title: "National Safety Heat Map", desc: "Crowdsourced data from users reporting unsafe locations. AI analyzes time-based risk, crime frequency, area safety score. Generates safe route suggestions.", color: "text-success" },
  { icon: Database, title: "Auto Evidence Protection", desc: "During SOS: front & back camera auto recording, audio recording, upload to secure cloud with tamper-proof storage and blockchain hash for file integrity.", color: "text-purple-500" },
  { icon: Cpu, title: "Smart Wearable Integration", desc: "Smartwatch SOS trigger, Bluetooth panic button, shake wrist to trigger alert. Extends safety beyond the phone.", color: "text-teal-500" },
];

const howItWorks = [
  { step: "1", title: "Set Up Your Profile", desc: "Add your emergency contacts, configure safety settings, and enable permissions." },
  { step: "2", title: "Stay Protected 24/7", desc: "The app runs in the background with AI threat detection, shake-to-SOS, and voice activation always ready." },
  { step: "3", title: "Trigger Alert Instantly", desc: "Press SOS, shake your phone, use voice commands, or let AI auto-detect threats and trigger alerts." },
  { step: "4", title: "Help Arrives Fast", desc: "Contacts receive live location, audio/video evidence, and can track you in real-time. Emergency services are notified." },
];

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "50K+", label: "Alerts Sent" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.8★", label: "App Rating" },
];

const testimonials = [
  { name: "Priya S.", text: "This app gave me confidence to travel alone at night. The SOS button is a lifesaver! The AI threat detection makes me feel truly protected.", rating: 5 },
  { name: "Anita R.", text: "The fake call feature helped me out of an uncomfortable situation. The safe route prediction is brilliant — it always picks well-lit paths.", rating: 5 },
  { name: "Meera K.", text: "I love how easy it is to share my live location with family. The guardian dashboard gives my parents peace of mind.", rating: 5 },
  { name: "Deepa M.", text: "The voice-activated SOS saved me when I couldn't reach my phone. Every woman needs this app!", rating: 5 },
];

const emergencyNumbers = [
  { label: "Police", number: "100", emoji: "🚔" },
  { label: "Ambulance", number: "108", emoji: "🚑" },
  { label: "Women Helpline", number: "1091", emoji: "👩" },
  { label: "Emergency (All)", number: "112", emoji: "🆘" },
  { label: "Domestic Violence", number: "181", emoji: "🏠" },
  { label: "Child Helpline", number: "1098", emoji: "👶" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-16 overflow-hidden">
        <div className="header-gradient">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block bg-primary-foreground/20 text-primary-foreground text-sm font-bold px-4 py-1.5 rounded-full mb-5">
                🛡 Your Safety, Our Priority
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-primary-foreground leading-tight mb-5">
                Women Safety App
              </h1>
              <p className="text-lg text-primary-foreground/85 leading-relaxed mb-4 max-w-lg">
                A reliable and easy-to-use safety solution that combines AI-powered technology with personal security. 
                Get instant emergency assistance, share your live location, voice-activated SOS, and stay protected — anytime, anywhere.
              </p>
              <p className="text-sm text-primary-foreground/70 mb-8 max-w-lg">
                Featuring AI-based threat detection, safe route prediction, guardian live monitoring, auto evidence protection, and India-wide emergency integration.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/dashboard"
                  className="bg-primary-foreground text-primary font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-shadow inline-flex items-center gap-2">
                  Get Started <ChevronRight className="w-5 h-5" />
                </Link>
                <a href="#features"
                  className="border-2 border-primary-foreground/40 text-primary-foreground font-bold text-lg px-8 py-4 rounded-full hover:bg-primary-foreground/10 transition-colors">
                  Explore Features
                </a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden md:block">
              <img src={heroImage} alt="Women Safety App - Stay Protected with AI-powered safety" className="rounded-3xl shadow-2xl w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="text-center">
              <p className="text-3xl font-display font-black text-primary">{s.value}</p>
              <p className="text-sm text-muted-foreground font-medium mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
          className="text-center mb-14">
          <span className="text-primary font-bold text-sm tracking-widest uppercase">Core Features</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
            Powerful Safety Tools at Your Fingertips
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our app provides comprehensive safety tools powered by AI, GPS, and real-time communication 
            to protect you in any situation — from instant alerts to smart threat detection.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coreFeatures.map((f, i) => (
            <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border/50 group">
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className={`w-7 h-7 ${f.color}`} />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Additional Features */}
      <section className="bg-accent/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            className="text-center mb-14">
            <span className="text-primary font-bold text-sm tracking-widest uppercase">More Features</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
              Smart Self-Defense & Prevention Tools
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {additionalFeatures.map((f, i) => (
              <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border/50 group">
                <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon className={`w-7 h-7 ${f.color}`} />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* India-Specific Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
          className="text-center mb-14">
          <span className="text-primary font-bold text-sm tracking-widest uppercase">🇮🇳 India-Ready</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
            India-Wide Emergency Integration
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Built specifically for India's infrastructure — works in rural areas, connects to government emergency services,
            and features multi-channel backup for low network conditions.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {indiaFeatures.map((f, i) => (
            <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-border/50 group">
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className={`w-7 h-7 ${f.color}`} />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-accent/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            className="text-center mb-14">
            <span className="text-primary font-bold text-sm tracking-widest uppercase">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
              Simple Steps to Complete Safety
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get protected in minutes. Our app is designed to be intuitive so you can focus on what matters — your safety.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => (
              <motion.div key={item.step} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-display font-black text-2xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="text-primary font-bold text-sm tracking-widest uppercase">About The App</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-6">
              Empowering Women with AI-Powered Digital Safety
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Women Safety App is a mobile application designed to enhance the safety and security of women 
              by providing instant access to emergency assistance and preventive safety tools. The app is user-friendly, 
              reliable, and built to respond quickly during critical situations.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This application aims to provide real-time support by connecting users with trusted contacts and 
              enabling immediate alerts when they feel unsafe. It integrates AI-based threat detection, 
              voice-activated SOS, safe route prediction, and India-wide emergency services.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Objective:</strong> To ensure quick emergency response, increase women's confidence and independence, 
              provide smart digital self-defense tools, and promote safety awareness and prevention. By integrating 
              emergency alerts, live tracking, voice activation, AI threat detection, and preventive tools, this app creates 
              a safer environment for women anytime and anywhere.
            </p>
            <div className="space-y-3">
              {[
                "Instant SOS with live GPS + audio/video streaming",
                "AI-based threat detection (scream, shake, movement)",
                "Voice-activated hands-free emergency alerts",
                "Guardian live monitoring dashboard for family",
                "Safe route prediction based on crime & lighting data",
                "India-wide emergency integration (112, 108, 1091)",
                "Low network / rural mode with SMS backup",
                "Tamper-proof evidence protection system",
              ].map(item => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
            className="grid grid-cols-2 gap-4">
            {[
              { icon: Heart, title: "Built with Care", desc: "Designed for real-world safety needs of Indian women" },
              { icon: Lock, title: "Privacy First", desc: "Your data stays secure & encrypted with tamper-proof storage" },
              { icon: Eye, title: "24/7 AI Protection", desc: "Always-on AI threat detection when you need it" },
              { icon: Smartphone, title: "Easy to Use", desc: "Simple one-tap interface for critical moments" },
              { icon: Fingerprint, title: "Biometric Lock", desc: "Secure app access with fingerprint or face ID" },
              { icon: Bell, title: "Smart Alerts", desc: "Geo-fencing, timer-based & shake-to-SOS alerts" },
            ].map(card => (
              <div key={card.title} className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 text-center">
                <card.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-display font-bold text-foreground text-sm mb-1">{card.title}</h4>
                <p className="text-xs text-muted-foreground">{card.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency Numbers */}
      <section className="bg-accent/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            className="text-center mb-14">
            <span className="text-primary font-bold text-sm tracking-widest uppercase">Emergency Helplines</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
              Important Emergency Numbers (India)
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Save these numbers. They could save a life.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {emergencyNumbers.map((n, i) => (
              <motion.a key={n.number} href={`tel:${n.number}`} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 text-center hover:shadow-lg transition-shadow">
                <p className="text-3xl mb-2">{n.emoji}</p>
                <p className="text-2xl font-display font-black text-primary">{n.number}</p>
                <p className="text-xs text-muted-foreground font-medium mt-1">{n.label}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
            className="text-center mb-14">
            <span className="text-primary font-bold text-sm tracking-widest uppercase">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-foreground mt-2 mb-4">
              Trusted by Thousands of Women
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border/50">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="w-4 h-4 fill-warning text-warning" />)}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
                <p className="font-display font-bold text-foreground text-sm">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusion / CTA Section */}
      <section className="header-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-black text-primary-foreground mb-4">
            Your Safety Matters. Start Now.
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-4 leading-relaxed">
            The Women Safety App is a reliable and easy-to-use safety solution that combines AI-powered technology with personal security. 
            By integrating emergency alerts, live tracking, voice activation, AI threat detection, and preventive tools, 
            this app aims to create a safer environment for women anytime and anywhere.
          </p>
          <p className="text-primary-foreground/70 max-w-lg mx-auto mb-8 text-sm">
            Don't wait for an emergency. Set up the app today and give yourself and your loved ones peace of mind.
          </p>
          <Link to="/dashboard"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-shadow">
            Open the App <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-display font-extrabold text-lg text-primary">SAFE</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A reliable safety solution combining AI-powered technology with personal security for women everywhere. 
                Empowering women with digital self-defense tools and smart safety features.
              </p>
            </div>
            <div>
              <h4 className="font-display font-bold text-foreground mb-3">Quick Links</h4>
              <div className="space-y-2">
                {["Features", "How It Works", "About"].map(l => (
                  <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors">{l}</a>
                ))}
                <Link to="/dashboard" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Open App
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold text-foreground mb-3">Emergency Numbers</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>🚔 Police: <span className="text-foreground font-semibold">100</span></p>
                <p>🚑 Ambulance: <span className="text-foreground font-semibold">108</span></p>
                <p>👩 Women Helpline: <span className="text-foreground font-semibold">1091</span></p>
                <p>🆘 Emergency: <span className="text-foreground font-semibold">112</span></p>
                <p>🏠 Domestic Violence: <span className="text-foreground font-semibold">181</span></p>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Women Safety App — SAFE. All rights reserved. Made with ❤️ for a safer world.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
