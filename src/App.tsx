import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Dashboard from "./pages/Dashboard";
import Contacts from "./pages/Contacts";
import FakeCall from "./pages/FakeCall";
import Report from "./pages/Report";
import SafetyTips from "./pages/SafetyTips";
import VoiceAlert from "./pages/VoiceAlert";
import SettingsPage from "./pages/SettingsPage";
import LiveLocation from "./pages/LiveLocation";
import SafetyTimer from "./pages/SafetyTimer";
import SafePlaces from "./pages/SafePlaces";
import AIThreat from "./pages/AIThreat";
import OfflineSOS from "./pages/OfflineSOS";
import BottomNav from "./components/BottomNav";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppShell = ({ children }: { children: React.ReactNode }) => (
  <div className="max-w-md mx-auto min-h-screen bg-background relative shadow-2xl">
    {children}
    <BottomNav />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          {[
            { path: "/dashboard", el: <Dashboard /> },
            { path: "/contacts", el: <Contacts /> },
            { path: "/fake-call", el: <FakeCall /> },
            { path: "/report", el: <Report /> },
            { path: "/safety-tips", el: <SafetyTips /> },
            { path: "/voice-alert", el: <VoiceAlert /> },
            { path: "/settings", el: <SettingsPage /> },
            { path: "/live-location", el: <LiveLocation /> },
            { path: "/safety-timer", el: <SafetyTimer /> },
            { path: "/safe-places", el: <SafePlaces /> },
            { path: "/ai-threat", el: <AIThreat /> },
            { path: "/offline-sos", el: <OfflineSOS /> },
          ].map(r => (
            <Route key={r.path} path={r.path} element={<AppShell>{r.el}</AppShell>} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
