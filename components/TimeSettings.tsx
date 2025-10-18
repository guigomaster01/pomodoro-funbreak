import React, { useEffect, useState } from "react";

export interface Durations {
  pomodoro: number;   
  short: number; 
  long: number;     
}

interface TimeSettingsProps {
  initial: Durations;
  onApply: (d: Durations) => void;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const TimeSettings: React.FC<TimeSettingsProps> = ({ initial, onApply }) => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Durations>(initial);

  useEffect(() => {
    setForm(initial);
  }, [initial]);

  const update = (key: keyof Durations, val: string) => {
    const n = Number(val);
    setForm((prev) => ({ ...prev, [key]: isNaN(n) ? prev[key] : clamp(Math.round(n), 1, 180) }));
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-700 text-white hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-400"
          title="Time settings"
        >
          ⏱️ Time Settings
        </button>
      </div>

      {open && (
        <div className="mt-3 p-4 rounded-xl bg-slate-800/60 ring-1 ring-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col text-slate-300 text-sm">
            <span className="mb-1">Pomodoro (min)</span>
            <input
              type="number"
              min={1}
              max={180}
              value={form.pomodoro}
              onChange={(e) => update("pomodoro", e.target.value)}
              className="px-3 py-2 bg-slate-900/70 rounded-lg border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            />
          </label>

          <label className="flex flex-col text-slate-300 text-sm">
            <span className="mb-1">Short Break (min)</span>
            <input
              type="number"
              min={1}
              max={180}
              value={form.short}
              onChange={(e) => update("short", e.target.value)}
              className="px-3 py-2 bg-slate-900/70 rounded-lg border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            />
          </label>

          <label className="flex flex-col text-slate-300 text-sm">
            <span className="mb-1">Long Break (min)</span>
            <input
              type="number"
              min={1}
              max={180}
              value={form.long}
              onChange={(e) => update("long", e.target.value)}
              className="px-3 py-2 bg-slate-900/70 rounded-lg border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 text-white"
            />
          </label>

          <div className="sm:col-span-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-600 text-white hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(form);
                setOpen(false);
              }}
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeSettings;
