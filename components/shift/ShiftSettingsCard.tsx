import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface ShiftSettingsForm {
  checkpoint_create_interval: string;
  guard_break_max_duration: string;
  guard_break_limit: string;
  geofence_radius: string;
  is_required_attachment: string;
}

interface ShiftSettingsCardProps {
  isOpen: boolean;
  initialSettings: ShiftSettingsForm;
  onSave: (settings: ShiftSettingsForm) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
}

export function ShiftSettingsCard({
  isOpen,
  initialSettings,
  onSave,
  onClose,
  isSaving,
}: ShiftSettingsCardProps) {
  const [form, setForm] = useState<ShiftSettingsForm>({
    checkpoint_create_interval: "0",
    guard_break_max_duration: "",
    guard_break_limit: "1",
    geofence_radius: "150",
    is_required_attachment: "",
  });

  useEffect(() => {
    if (isOpen) {
      setForm({
        checkpoint_create_interval:
          initialSettings.checkpoint_create_interval !== undefined && initialSettings.checkpoint_create_interval !== null
            ? String(initialSettings.checkpoint_create_interval)
            : "0",
        guard_break_max_duration: initialSettings.guard_break_max_duration || "",
        guard_break_limit: initialSettings.guard_break_limit || "1",
        geofence_radius: initialSettings.geofence_radius || "150",
        is_required_attachment:
          initialSettings.is_required_attachment !== undefined && initialSettings.is_required_attachment !== null
            ? String(initialSettings.is_required_attachment)
            : "",
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;
  const handleSave = () => {
    onSave(form);
  };

  return (
    <Card className="border-slate-200 shadow-sm rounded-xl bg-white mb-6 p-4 sm:p-6">
      <div className="border-b border-slate-100 pb-3 sm:pb-4 mb-4 sm:mb-6">
        <h2 className="text-lg font-bold text-slate-800">Shift Settings</h2>
        <p className="text-xs text-slate-500 mt-1">Configure intervals, break durations and limits for this shift.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="space-y-1.5">
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Create Checkpoint Interval</Label>
          <select
            value={form.checkpoint_create_interval}
            onChange={(e) => setForm(prev => ({ ...prev, checkpoint_create_interval: e.target.value }))}
            className="w-full h-11 px-3 bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0064cb]/5 focus:border-[#0064cb] rounded-lg text-sm text-slate-800 transition-all cursor-pointer"
          >
            <option value="">Select interval...</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
            <option value="0">Not Required</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Guard Break Max Duration</Label>
          <div className="relative">
            <Input
              type="number"
              min={1}
              value={form.guard_break_max_duration}
              onKeyDown={(e) => {
                if (e.key === "-" || e.key === "e" || e.key === ".") e.preventDefault();
              }}
              onChange={(e) => {
                const val = e.target.value;
                if (val.includes("-") || val.includes(".") || val === "0") return;
                setForm(prev => ({ ...prev, guard_break_max_duration: val }));
              }}
              placeholder="e.g. 30"
              className="h-11 pr-14 bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#0064cb]/5 focus:border-[#0064cb] rounded-lg text-sm text-slate-800"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-medium pointer-events-none">Mins</span>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Geofence Radius (Meters)</Label>
          <Input
            type="number"
            min={0}
            value={form.geofence_radius}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e" || e.key === ".") e.preventDefault();
            }}
            onChange={(e) => {
              const val = e.target.value;
              if (val.includes("-") || val.includes(".")) return;
              setForm(prev => ({ ...prev, geofence_radius: val }));
            }}
            placeholder="e.g. 150"
            className="h-11 bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#0064cb]/5 focus:border-[#0064cb] rounded-lg text-sm text-slate-800"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Guard Break Limit (Count)</Label>
          <Input
            type="number"
            min={1}
            value={form.guard_break_limit}
            onKeyDown={(e) => {
              if (e.key === "-" || e.key === "e" || e.key === ".") e.preventDefault();
            }}
            onChange={(e) => {
              const val = e.target.value;
              if (val.includes("-") || val.includes(".") || val === "0") return;
              setForm(prev => ({ ...prev, guard_break_limit: val }));
            }}
            placeholder="e.g. 2"
            className="h-11 bg-slate-50 border-slate-200 focus:bg-white focus:ring-[#0064cb]/5 focus:border-[#0064cb] rounded-lg text-sm text-slate-800"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Require Attachments from Guard</Label>
          <select
            value={form.is_required_attachment}
            onChange={(e) => setForm(prev => ({ ...prev, is_required_attachment: e.target.value }))}
            className="w-full h-11 px-3 bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0064cb]/5 focus:border-[#0064cb] rounded-lg text-sm text-slate-800 transition-all cursor-pointer"
          >
            <option value="">Select Attachments</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>
      </div>
      <div className="mt-6 pt-5 sm:pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5 sm:gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="w-full sm:w-auto h-11 px-6 sm:px-8 rounded-lg font-bold text-slate-800 hover:bg-slate-50 border-slate-200 transition-all active:scale-95 cursor-pointer"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full sm:w-auto h-11 px-6 sm:px-8 rounded-lg font-bold bg-[#0064cb] hover:bg-[#0052ae] text-white shadow-lg shadow-[#0064cb]/20 transition-all active:scale-95 flex justify-center gap-2 cursor-pointer"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Settings"}
        </Button>
      </div>
    </Card>
  );
}
