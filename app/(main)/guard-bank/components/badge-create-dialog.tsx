"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Upload, Check, Crop, X, ShieldCheck, Camera, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { ImageCropDialog } from "./image-crop-dialog";

interface BadgeCreateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  defaultName: string;
  defaultEmail: string;
  defaultHeadshotUrl: string;
  onSubmit: (formData: FormData) => Promise<boolean>;
  isSubmitting: boolean;
}

export function BadgeCreateDialog({
  isOpen,
  onClose,
  defaultName,
  defaultEmail,
  defaultHeadshotUrl,
  onSubmit,
  isSubmitting
}: BadgeCreateDialogProps) {
  const [badgeName, setBadgeName] = useState("");
  const [badgeType, setBadgeType] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [hasHeadshot, setHasHeadshot] = useState(true);
  const [selectedHeadshotFile, setSelectedHeadshotFile] = useState<File | null>(null);

  const [isCropModalOpen, setIsCropModalOpen] = useState(false);
  const [cropImageSrc, setCropImageSrc] = useState("");
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    badgeType?: string;
    issueDate?: string;
    expiryDate?: string;
    headshot?: string;
  }>({});

  useEffect(() => {
    if (isOpen) {
      setBadgeName(defaultName);
      setBadgeType("");
      const today = new Date().toISOString().split("T")[0];
      setIssueDate(today);
      setExpiryDate("");
      setHasHeadshot(!!defaultHeadshotUrl);
      setSelectedHeadshotFile(null);
      setFormErrors({});
    }
  }, [isOpen, defaultName, defaultHeadshotUrl]);

  const handleNameChange = (val: string) => {
    setBadgeName(val);
    if (formErrors.name) {
      setFormErrors(prev => ({ ...prev, name: undefined }));
    }
  };

  const handleBadgeTypeChange = (val: string) => {
    setBadgeType(val);
    if (formErrors.badgeType) {
      setFormErrors(prev => ({ ...prev, badgeType: undefined }));
    }
  };

  const handleIssueDateChange = (val: string) => {
    setIssueDate(val);
    if (formErrors.issueDate) {
      setFormErrors(prev => ({ ...prev, issueDate: undefined }));
    }
  };

  const handleExpiryDateChange = (val: string) => {
    setExpiryDate(val);
    if (formErrors.expiryDate) {
      setFormErrors(prev => ({ ...prev, expiryDate: undefined }));
    }
  };

  const handleOpenCrop = () => {
    let src = "";
    if (selectedHeadshotFile) {
      src = URL.createObjectURL(selectedHeadshotFile);
    } else if (defaultHeadshotUrl) {
      src = defaultHeadshotUrl;
    }
    if (src) {
      setCropImageSrc(src);
      setIsCropModalOpen(true);
    } else {
      toast.error("No image available to crop");
    }
  };

  const handleCropApplied = (file: File) => {
    setSelectedHeadshotFile(file);
    setHasHeadshot(true);
    setIsCropModalOpen(false);
    if (formErrors.headshot) {
      setFormErrors(prev => ({ ...prev, headshot: undefined }));
    }
    toast.success("Image cropped successfully!");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errors: typeof formErrors = {};
    if (!badgeName.trim()) {
      errors.name = "Name is required";
    }
    if (!badgeType.trim()) {
      errors.badgeType = "Badge type is required";
    }
    if (!issueDate) {
      errors.issueDate = "Issue date is required";
    }
    if (!expiryDate) {
      errors.expiryDate = "Expiry date is required";
    }
    if (!hasHeadshot || (!selectedHeadshotFile && !defaultHeadshotUrl)) {
      errors.headshot = "A passport headshot is required";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast.error("Please fill in all required fields");
      return;
    }

    setFormErrors({});

    const formData = new FormData();
    formData.append("name", badgeName);
    formData.append("badge", badgeType);
    formData.append("date_new", issueDate);
    formData.append("expiry_new", expiryDate);
    formData.append("email", defaultEmail);

    if (selectedHeadshotFile) {
      formData.append("passport_image", selectedHeadshotFile, selectedHeadshotFile.name);
    } else if (defaultHeadshotUrl) {
      try {
        const response = await fetch(defaultHeadshotUrl);
        const blob = await response.blob();
        formData.append("passport_image", blob, "headshot.png");
      } catch (error) {
        toast.error("Failed to load original passport image. Please upload a new image.");
        return;
      }
    } else {
      toast.error("A passport headshot is required");
      return;
    }

    const success = await onSubmit(formData);
    if (success) {
      onClose();
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-xl bg-white p-0 rounded-2xl shadow-2xl font-sans overflow-hidden border border-slate-200/80 max-h-[92vh] flex flex-col">
          <DialogHeader className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex flex-row items-center gap-3 text-left shrink-0">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4.5 h-4.5 text-[#0064cb]" />
            </div>
            <div className="space-y-0.5 pr-6">
              <DialogTitle className="text-base sm:text-lg font-bold text-slate-900">
                Upload FAST GUARD BADGE ID
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Configure guard credentials and passport headshot for badge generation.
              </DialogDescription>
            </div>
          </DialogHeader>

          <form onSubmit={handleFormSubmit} className="p-6 space-y-5 overflow-y-auto">
            {/* Passport Image */}
            <div className="space-y-2">
              <label className={cn("text-xs font-bold uppercase tracking-wider block", formErrors.headshot ? "text-red-600" : "text-slate-600")}>
                Passport Image
              </label>

              {hasHeadshot && (selectedHeadshotFile || defaultHeadshotUrl) ? (
                <div className={cn("bg-slate-50/70 border rounded-xl p-3.5 flex items-center gap-4 transition-colors", formErrors.headshot ? "border-red-400" : "border-slate-200/80")}>
                  <img
                    src={selectedHeadshotFile ? URL.createObjectURL(selectedHeadshotFile) : defaultHeadshotUrl}
                    alt="Passport Headshot"
                    className="w-20 h-24 rounded-lg border border-slate-200 shadow-xs object-cover shrink-0 bg-white"
                  />
                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      {selectedHeadshotFile ? "Headshot Selected" : "Headshot Auto-loaded"}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Crop to frame the face clearly before generating the badge.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleOpenCrop}
                        className="h-8 text-xs font-semibold flex items-center gap-1.5 px-3 rounded-lg border-blue-200 text-[#0064cb] bg-white hover:bg-blue-50 cursor-pointer"
                      >
                        <Crop className="w-3.5 h-3.5" />
                        Crop
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setHasHeadshot(false);
                          setSelectedHeadshotFile(null);
                        }}
                        className="h-8 text-xs font-semibold flex items-center gap-1.5 px-3 rounded-lg border-red-200 text-red-600 bg-white hover:bg-red-50 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <label
                  className={cn(
                    "border-2 border-dashed rounded-xl p-5 bg-slate-50/60 hover:bg-blue-50/30 hover:border-blue-300 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer",
                    formErrors.headshot ? "border-red-400 bg-red-50/30" : "border-slate-200"
                  )}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0064cb]">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div className="text-center space-y-0.5">
                    <p className="text-xs font-semibold text-slate-700">No passport headshot loaded</p>
                    <p className="text-[11px] text-slate-400">PNG, JPG, JPEG or HEIC supported</p>
                  </div>
                  <span className="mt-1 h-8 text-xs font-semibold px-3.5 border border-slate-200 hover:border-[#0064cb] hover:text-[#0064cb] rounded-lg text-slate-700 bg-white shadow-2xs inline-flex items-center gap-1.5 transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Headshot Image
                  </span>
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.heic,image/png,image/jpeg,image/heic"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedHeadshotFile(file);
                        setHasHeadshot(true);
                        if (formErrors.headshot) {
                          setFormErrors(prev => ({ ...prev, headshot: undefined }));
                        }
                      }
                    }}
                  />
                </label>
              )}
              {formErrors.headshot && (
                <p className="text-[11px] font-semibold text-red-600 mt-1">{formErrors.headshot}</p>
              )}
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className={cn("text-xs font-bold uppercase tracking-wider block", formErrors.name ? "text-red-600" : "text-slate-600")}>
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={badgeName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className={cn(
                    "w-full h-10 text-sm font-medium px-3.5 border rounded-lg bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all text-slate-900",
                    formErrors.name ? "border-red-400 focus:ring-red-500/15 focus:border-red-500" : "border-slate-200 focus:ring-[#0064cb]/15 focus:border-[#0064cb]"
                  )}
                />
                {formErrors.name && (
                  <p className="text-[11px] font-semibold text-red-600">{formErrors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className={cn("text-xs font-bold uppercase tracking-wider block", formErrors.badgeType ? "text-red-600" : "text-slate-600")}>
                  Badge Type
                </label>
                <input
                  type="text"
                  placeholder="Enter badge type"
                  value={badgeType}
                  onChange={(e) => handleBadgeTypeChange(e.target.value)}
                  className={cn(
                    "w-full h-10 text-sm font-medium px-3.5 border rounded-lg bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all text-slate-900",
                    formErrors.badgeType ? "border-red-400 focus:ring-red-500/15 focus:border-red-500" : "border-slate-200 focus:ring-[#0064cb]/15 focus:border-[#0064cb]"
                  )}
                />
                {formErrors.badgeType && (
                  <p className="text-[11px] font-semibold text-red-600">{formErrors.badgeType}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className={cn("text-xs font-bold uppercase tracking-wider block", formErrors.issueDate ? "text-red-600" : "text-slate-600")}>
                  Issue Date
                </label>
                <input
                  type="date"
                  value={issueDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => handleIssueDateChange(e.target.value)}
                  className={cn(
                    "w-full h-10 text-sm font-medium px-3.5 border rounded-lg bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all text-slate-900",
                    formErrors.issueDate ? "border-red-400 focus:ring-red-500/15 focus:border-red-500" : "border-slate-200 focus:ring-[#0064cb]/15 focus:border-[#0064cb]"
                  )}
                />
                {formErrors.issueDate && (
                  <p className="text-[11px] font-semibold text-red-600">{formErrors.issueDate}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className={cn("text-xs font-bold uppercase tracking-wider block", formErrors.expiryDate ? "text-red-600" : "text-slate-600")}>
                  Expiry Date
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  min={issueDate || new Date().toISOString().split("T")[0]}
                  onChange={(e) => handleExpiryDateChange(e.target.value)}
                  className={cn(
                    "w-full h-10 text-sm font-medium px-3.5 border rounded-lg bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 transition-all text-slate-900",
                    formErrors.expiryDate ? "border-red-400 focus:ring-red-500/15 focus:border-red-500" : "border-slate-200 focus:ring-[#0064cb]/15 focus:border-[#0064cb]"
                  )}
                />
                {formErrors.expiryDate && (
                  <p className="text-[11px] font-semibold text-red-600">{formErrors.expiryDate}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="Enter email"
                  value={defaultEmail}
                  disabled
                  className="w-full h-10 text-sm font-medium pl-10 pr-3.5 border border-slate-200/80 rounded-lg bg-slate-100/70 text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                className="h-10 px-4 rounded-lg border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-10 px-6 bg-[#0064cb] hover:bg-[#0052ae] text-white font-semibold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all active:scale-[0.99] border-none"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating Badge...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Submit
                  </>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ImageCropDialog
        isOpen={isCropModalOpen}
        onClose={() => setIsCropModalOpen(false)}
        imageSrc={cropImageSrc}
        onCropApplied={handleCropApplied}
      />
    </>
  );
}
