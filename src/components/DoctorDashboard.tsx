"use client";

import { useState } from "react";
import { Activity, AlertOctagon, Check, FileText, RefreshCw, ShieldCheck } from "lucide-react";
import { SYMPTOMS, TriageCase, UrgencyLevel, WEEKLY_CASELOAD } from "@/lib/triageData";

interface DoctorDashboardProps { cases: TriageCase[]; isOnline: boolean; onSyncNow: () => void; onMarkAttended: (id: string) => void; }

const URGENCY_RANK: Record<UrgencyLevel, number> = { red: 0, yellow: 1, green: 2 };
const BADGE_STYLE: Record<UrgencyLevel, string> = {
  red: "text-[#B91C1C] bg-[#FEF2F2] border-[#FECACA]",
  yellow: "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]",
  green: "text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]",
};
const BADGE_LABEL: Record<UrgencyLevel, string> = { red: "Emergency", yellow: "Clinic Visit", green: "Home Care" };

export default function DoctorDashboard({ cases, isOnline, onSyncNow, onMarkAttended }: DoctorDashboardProps) {
  const sortedCases = [...cases].sort((a, b) => URGENCY_RANK[a.urgency] - URGENCY_RANK[b.urgency]);
  const [selectedId, setSelectedId] = useState<string>(sortedCases[0]?.id ?? "");

  const selectedCase = sortedCases.find((c) => c.id === selectedId) ?? sortedCases[0];
  const latestRed = sortedCases.find((c) => c.urgency === "red" && !c.attended);
  const redCount = cases.filter((c) => c.urgency === "red").length;
  const pendingCount = cases.filter((c) => c.syncStatus === "pending_sync").length;
  const workloadPct = Math.min(100, 54 + cases.length * 4);
  const workloadStatus = workloadPct >= 85 ? "High Burnout Risk" : workloadPct >= 70 ? "Moderate Burnout Risk" : "Normal Load";
  const maxWeekly = Math.max(...WEEKLY_CASELOAD.map((d) => d.count));
  const symptomNames = (ids: TriageCase["symptoms"]) => ids.map((id) => SYMPTOMS.find((s) => s.id === id)?.labels.en ?? id).join(", ");

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {latestRed && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] border-l-4 border-l-[#B91C1C] rounded-md">
          <div className="flex items-center gap-3">
            <AlertOctagon className="w-5 h-5 text-[#B91C1C] shrink-0" strokeWidth={1.75} />
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#B91C1C]">Active Red-Flag Alert</p>
              <p className="text-sm font-medium text-[#1C1E1C]">{latestRed.patientLabel} · {latestRed.village} — {symptomNames(latestRed.symptoms)}</p>
            </div>
          </div>
          <button type="button" onClick={() => onMarkAttended(latestRed.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold rounded-md transition-colors">
            <Check className="w-3.5 h-3.5" strokeWidth={2} />Mark Attended
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-[#DFDFD8] rounded-md p-4">
          <p className="text-xs uppercase tracking-wider text-[#525852]">Total Cases Today</p>
          <p className="text-2xl font-semibold text-[#1C1E1C] tabular-nums mt-1">{cases.length}</p>
          <p className="text-xs text-[#525852] mt-1">Ramanagara PHC Cluster</p>
        </div>
        <div className="bg-white border border-[#DFDFD8] rounded-md p-4">
          <p className="text-xs uppercase tracking-wider text-[#525852]">High-Risk (Red) Alerts</p>
          <p className="text-2xl font-semibold text-[#B91C1C] tabular-nums mt-1">{redCount}</p>
          <p className="text-xs text-[#525852] mt-1">Prioritized at top of ledger</p>
        </div>
        <div className="bg-white border border-[#DFDFD8] rounded-md p-4 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#525852]">Pending Offline Syncs</p>
            <div className="flex items-center justify-between gap-2 mt-1">
              <p className="text-2xl font-semibold text-[#1C1E1C] tabular-nums">{pendingCount}</p>
              {pendingCount > 0 && (
                <button type="button" onClick={onSyncNow} disabled={!isOnline}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1B4332] hover:bg-[#143326] disabled:bg-[#DFDFD8] disabled:text-[#525852] text-white text-xs font-medium rounded-md transition-colors">
                  <RefreshCw className="w-3 h-3" strokeWidth={2} />Sync Now
                </button>
              )}
            </div>
          </div>
          <p className="text-xs text-[#525852] mt-1">{isOnline ? "Device ready to upload" : "Offline — connect to sync"}</p>
        </div>
        <div className="bg-white border border-[#DFDFD8] rounded-md p-4">
          <p className="text-xs uppercase tracking-wider text-[#525852]">ASHA Daily Workload</p>
          <p className="text-sm font-semibold text-[#1C1E1C] tabular-nums mt-1.5">{workloadPct}% — <span className="text-[#B45309]">{workloadStatus}</span></p>
          <div className="w-full h-2.5 bg-[#F7F6F2] border border-[#DFDFD8] rounded-sm mt-2.5 overflow-hidden">
            <div className="h-full bg-[#B45309] rounded-sm transition-all" style={{ width: `${workloadPct}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[7fr_3fr] gap-4 items-start">
        <div className="bg-white border border-[#DFDFD8] rounded-md overflow-hidden">
          <div className="px-4 py-3 border-b border-[#DFDFD8] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#1C1E1C]">Patient Triage Ledger</h2>
            <span className="text-xs text-[#525852] tabular-nums">{sortedCases.length} records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F6F2] border-b border-[#DFDFD8] text-[11px] uppercase tracking-wider text-[#525852]">
                  <th className="py-2.5 px-4 font-medium">Patient / Village</th>
                  <th className="py-2.5 px-3 font-medium">Symptoms</th>
                  <th className="py-2.5 px-3 font-medium">Urgency</th>
                  <th className="py-2.5 px-3 font-medium">Sync Status</th>
                  <th className="py-2.5 px-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFDFD8] text-sm">
                {sortedCases.map((c) => {
                  const isSelected = selectedCase?.id === c.id;
                  return (
                    <tr key={c.id} className={isSelected ? "bg-[#F7F6F2]" : "hover:bg-[#F7F6F2]/60"}>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#1C1E1C]">{c.patientLabel}</p>
                        <p className="text-xs text-[#525852] tabular-nums">{c.village} · {c.timestamp}</p>
                      </td>
                      <td className="py-3 px-3 text-xs text-[#1C1E1C] max-w-[200px]">{symptomNames(c.symptoms)}</td>
                      <td className="py-3 px-3">
                        <span className={`inline-block px-2 py-0.5 text-xs font-medium border rounded-sm ${BADGE_STYLE[c.urgency]}`}>{BADGE_LABEL[c.urgency]}</span>
                        {c.attended && <span className="ml-1.5 text-[11px] text-[#525852]">Attended</span>}
                      </td>
                      <td className="py-3 px-3 text-xs">
                        {c.syncStatus === "synced"
                          ? <span className="inline-flex items-center gap-1 text-[#15803D]"><ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.75} />Synced</span>
                          : <span className="text-[#B45309] font-medium">Pending Sync</span>}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button type="button" onClick={() => setSelectedId(c.id)}
                          className={`px-2.5 py-1 text-xs font-medium border rounded-sm transition-colors ${isSelected ? "bg-[#1B4332] text-white border-[#1B4332]" : "bg-white text-[#1C1E1C] border-[#DFDFD8] hover:border-[#525852]"}`}>
                          View Brief
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          {selectedCase && (
            <div className="bg-white border border-[#DFDFD8] rounded-md p-4">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#DFDFD8]">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1B4332]" strokeWidth={1.75} />
                  <h3 className="text-sm font-semibold text-[#1C1E1C]">Clinical Brief</h3>
                </div>
                <span className="text-xs text-[#525852] tabular-nums">{selectedCase.id}</span>
              </div>
              <p className="text-xs font-medium text-[#1C1E1C] mt-3">{selectedCase.patientLabel} · {selectedCase.village}</p>
              <ul className="mt-3 space-y-2.5 text-xs text-[#1C1E1C] leading-relaxed">
                <li><span className="block uppercase tracking-wider text-[11px] text-[#525852] font-medium">Symptoms</span>{symptomNames(selectedCase.symptoms)}</li>
                <li><span className="block uppercase tracking-wider text-[11px] text-[#525852] font-medium">Risk Reason</span>{selectedCase.riskReason}</li>
                <li><span className="block uppercase tracking-wider text-[11px] text-[#525852] font-medium">Recommended PHC Action</span>{selectedCase.phcAction}</li>
              </ul>
            </div>
          )}

          <div className="bg-white border border-[#DFDFD8] rounded-md p-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#DFDFD8]">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#1B4332]" strokeWidth={1.75} />
                <h3 className="text-sm font-semibold text-[#1C1E1C]">ASHA Worker Caseload</h3>
              </div>
              <span className="text-[11px] uppercase tracking-wider text-[#525852]">7-Day</span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-32 pt-5">
              {WEEKLY_CASELOAD.map((item) => (
                <div key={item.day} className="flex flex-col items-center h-full justify-end gap-1">
                  <span className="text-[11px] text-[#525852] tabular-nums">{item.count}</span>
                  <div className="w-full bg-[#F7F6F2] border border-[#DFDFD8] rounded-sm h-20 flex items-end overflow-hidden">
                    <div className={`w-full rounded-sm ${item.count >= 21 ? "bg-[#B45309]" : "bg-[#1B4332]"}`} style={{ height: `${Math.round((item.count / maxWeekly) * 100)}%` }} />
                  </div>
                  <span className="text-[11px] text-[#525852]">{item.day}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#525852] mt-3">Peak fatigue days (&ge;21 visits) flagged in amber.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
