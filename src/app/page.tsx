"use client";

import { useEffect, useState } from "react";
import { HeartPulse, Wifi, WifiOff } from "lucide-react";
import VillagerIntake from "@/components/VillagerIntake";
import DoctorDashboard from "@/components/DoctorDashboard";
import { SAMPLE_CASES, TriageCase } from "@/lib/triageData";

const STORAGE_KEY = "gramin_cases";

export default function HomePage() {
  const [view, setView] = useState<"intake" | "dashboard">("intake");
  const [cases, setCases] = useState<TriageCase[]>(SAMPLE_CASES);
  const [hydrated, setHydrated] = useState(false);
  const [networkOnline, setNetworkOnline] = useState(true);
  const [simulateOffline, setSimulateOffline] = useState(false);

  const isOnline = networkOnline && !simulateOffline;
  const pendingCount = cases.filter((c) => c.syncStatus === "pending_sync").length;

  useEffect(() => {
    setNetworkOnline(typeof navigator !== "undefined" ? navigator.onLine : true);
    const goOnline = () => setNetworkOnline(true);
    const goOffline = () => setNetworkOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setCases(parsed);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_CASES));
      }
    } catch {
      // Fallback to SAMPLE_CASES if localStorage is unavailable
    }
    setHydrated(true);

    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
    } catch {
      // Ignore storage quota errors
    }
  }, [cases, hydrated]);

  const handleSaveCase = (newCase: TriageCase) => setCases((prev) => [newCase, ...prev]);

  const handleSyncNow = () => {
    if (!isOnline) return;
    setCases((prev) => prev.map((c) => (c.syncStatus === "pending_sync" ? { ...c, syncStatus: "synced" } : c)));
  };

  const handleMarkAttended = (id: string) => {
    setCases((prev) => prev.map((c) => (c.id === id ? { ...c, attended: true } : c)));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1C1E1C]">
      <header className="bg-white border-b border-[#DFDFD8] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1B4332] text-white rounded-md flex items-center justify-center shrink-0">
              <HeartPulse className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1C1E1C] leading-none">Gramin Swasthya</p>
              <p className="text-[11px] text-[#525852] mt-1 leading-none">PHC Field &amp; Triage System</p>
            </div>
          </div>

          <div className="inline-flex border border-[#DFDFD8] rounded-md overflow-hidden bg-[#F7F6F2]">
            <button
              type="button"
              onClick={() => setView("intake")}
              className={`px-3 py-1.5 text-xs font-medium transition-colors border-r border-[#DFDFD8] ${
                view === "intake" ? "bg-[#1B4332] text-white" : "text-[#525852] hover:text-[#1C1E1C]"
              }`}
            >
              Villager Intake (Mobile)
            </button>
            <button
              type="button"
              onClick={() => setView("dashboard")}
              className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "dashboard" ? "bg-[#1B4332] text-white" : "text-[#525852] hover:text-[#1C1E1C]"
              }`}
            >
              ASHA &amp; PHC Dashboard
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium border rounded-md ${
                isOnline
                  ? "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]"
                  : "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]"
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" strokeWidth={1.75} /> : <WifiOff className="w-3.5 h-3.5" strokeWidth={1.75} />}
              <span>{isOnline ? "Online" : "Offline Mode"}</span>
              <span className="text-[#DFDFD8]">|</span>
              <span className="tabular-nums">{pendingCount} Pending Sync</span>
            </div>
            <button
              type="button"
              onClick={() => setSimulateOffline((prev) => !prev)}
              className={`px-2.5 py-1.5 text-xs font-medium border rounded-md transition-colors ${
                simulateOffline
                  ? "bg-[#1C1E1C] text-white border-[#1C1E1C]"
                  : "bg-white text-[#1C1E1C] border-[#DFDFD8] hover:border-[#525852]"
              }`}
            >
              {simulateOffline ? "Go Online" : "Simulate Offline"}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        {view === "intake" ? (
          <VillagerIntake isOnline={isOnline} onSaveCase={handleSaveCase} />
        ) : (
          <DoctorDashboard
            cases={cases}
            isOnline={isOnline}
            onSyncNow={handleSyncNow}
            onMarkAttended={handleMarkAttended}
          />
        )}
      </main>
    </div>
  );
}
