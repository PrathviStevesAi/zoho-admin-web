"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Camera,
  Edit3,
  Loader2,
  Eye,
  EyeOff,
  ZoomIn,
  ChevronRight,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { fetchProfileAction, updateProfileAction, generateUploadUrlAction, sendEmailOtpAction, verifyEmailOtpAction } from "@/actions/profile.actions";
import { UserProfile } from "@/types/profile.types";

const countries = [
  { name: "Argentina", code: "ar", dialCode: "+54" },
  { name: "Bolivia", code: "bo", dialCode: "+591" },
  { name: "Brazil", code: "br", dialCode: "+55" },
  { name: "Canada", code: "ca", dialCode: "+1" },
  { name: "Chile", code: "cl", dialCode: "+56" },
  { name: "Colombia", code: "co", dialCode: "+57" },
  { name: "Ecuador", code: "ec", dialCode: "+593" },
  { name: "Guyana", code: "gy", dialCode: "+592" },
  { name: "Paraguay", code: "py", dialCode: "+595" },
  { name: "Peru", code: "pe", dialCode: "+51" },
  { name: "Suriname", code: "sr", dialCode: "+597" },
  { name: "United States", code: "us", dialCode: "+1" },
  { name: "Uruguay", code: "uy", dialCode: "+598" },
  { name: "Venezuela", code: "ve", dialCode: "+58" }
];

const findCountryFromPhone = (phone: string) => {
  if (!phone || !phone.startsWith("+")) return null;
  const sortedCountries = [...countries].sort((a, b) => {
    if (b.dialCode.length !== a.dialCode.length) {
      return b.dialCode.length - a.dialCode.length;
    }
    if (a.code === "us") return -1;
    if (b.code === "us") return 1;
    return 0;
  });
  for (const country of sortedCountries) {
    if (phone.startsWith(country.dialCode)) {
      return country;
    }
  }
  return null;
};

const getCountryAndPhone = (phoneVal: string) => {
  const countryMatch = findCountryFromPhone(phoneVal);
  if (countryMatch) {
    return {
      country: countryMatch,
      phone: phoneVal.slice(countryMatch.dialCode.length)
    };
  }
  return {
    country: countries[11],
    phone: phoneVal
  };
};

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isImagePreviewOpen, setIsImagePreviewOpen] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedCountry, setSelectedCountry] = useState(countries[11]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [emailToUpdate, setEmailToUpdate] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [otpResendTimer, setOtpResendTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpResendTimer > 0) {
      interval = setInterval(() => {
        setOtpResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpResendTimer]);

  const [editFormData, setEditFormData] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    old_password: "",
    new_password: "",
    profile_img_url: ""
  });

  const currentFullPhone = editFormData.phone_number
    ? `+1${editFormData.phone_number}`
    : "";
  const isFormChanged = user ? (
    editFormData.first_name !== user.first_name ||
    editFormData.last_name !== user.last_name ||
    currentFullPhone !== (user.phone_number || "") ||
    editFormData.old_password !== "" ||
    editFormData.new_password !== ""
  ) : false;

  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await fetchProfileAction();
      console.log("fetchProfileAction Response:", res);
      if (res.success && res.data) {
        setUser(res.data);
        const parsed = getCountryAndPhone(res.data.phone_number || "");
        setSelectedCountry(parsed.country);
        setEmailToUpdate(res.data.email || "");
        setEditFormData({
          first_name: res.data.first_name || "",
          last_name: res.data.last_name || "",
          phone_number: parsed.phone,
          old_password: "",
          new_password: "",
          profile_img_url: res.data.profile_img_url || ""
        });
      } else {
        const defaultUser = {
          first_name: "not found",
          last_name: "not found",
          email: "not found",
          phone_number: "0000000000",
          role: "not found",
          profile_img_url: "",
        } as any;
        setUser(defaultUser);
        const parsed = getCountryAndPhone(defaultUser.phone_number);
        setSelectedCountry(parsed.country);
        setEmailToUpdate(defaultUser.email || "");
        setEditFormData({
          first_name: defaultUser.first_name || "",
          last_name: defaultUser.last_name || "",
          phone_number: parsed.phone,
          old_password: "",
          new_password: "",
          profile_img_url: defaultUser.profile_img_url || ""
        });
        toast.error(res?.error || "Failed to load profile, showing guest view");
      }
    } catch (err: any) {
      console.error("Error loading profile:", err);
      const defaultUser = {
        first_name: "not found",
        last_name: "not found",
        email: "not found",
        phone_number: "0000000000",
        role: "not found",
        profile_img_url: "",
      } as any;
      setUser(defaultUser);
      const parsed = getCountryAndPhone(defaultUser.phone_number);
      setSelectedCountry(parsed.country);
      setEmailToUpdate(defaultUser.email || "");
      setEditFormData({
        first_name: defaultUser.first_name || "",
        last_name: defaultUser.last_name || "",
        phone_number: parsed.phone,
        old_password: "",
        new_password: "",
        profile_img_url: defaultUser.profile_img_url || ""
      });
      toast.error(err?.message || "Failed to load profile, showing guest view");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSendEmailOtp = async () => {
    if (!emailToUpdate) {
      toast.error("Please enter an email address");
      return;
    }
    setIsSendingOtp(true);
    const res = await sendEmailOtpAction(emailToUpdate);
    setIsSendingOtp(false);
    if (res.success) {
      toast.success(res.message || "OTP sent to your email");
      setOtpSent(true);
      setOtpResendTimer(300);
    } else {
      toast.error(res.error || "Failed to send OTP");
    }
  };

  const handleVerifyEmailOtp = async () => {
    if (!otpValue) {
      toast.error("Please enter the OTP");
      return;
    }
    setIsVerifyingOtp(true);
    const res = await verifyEmailOtpAction(emailToUpdate, otpValue);
    setIsVerifyingOtp(false);
    if (res.success) {
      toast.success(res.message || "Email verified successfully");
      setOtpSent(false);
      setOtpValue("");
      await loadProfile();
      setIsEditing(false);
    } else {
      toast.error(res.error || "Failed to verify OTP");
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    if (user) {
      const parsed = getCountryAndPhone(user.phone_number || "");
      setSelectedCountry(parsed.country);
      setEmailToUpdate(user.email || "");
      setEditFormData({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone_number: parsed.phone,
        old_password: "",
        new_password: "",
        profile_img_url: user.profile_img_url || ""
      });
    }
    setOtpSent(false);
    setOtpValue("");
    setOtpResendTimer(0);
  };

  const handleStartEdit = () => {
    setIsEditing(true);
    if (user) {
      setEmailToUpdate(user.email || "");
    }
    setOtpSent(false);
    setOtpValue("");
    setOtpResendTimer(0);
  };

  const handleUpdateProfile = async () => {
    setIsUpdating(true);
    try {
      const payload: any = {
        first_name: editFormData.first_name,
        last_name: editFormData.last_name,
        phone_number: currentFullPhone,
      };

      if (editFormData.profile_img_url && !editFormData.profile_img_url.startsWith('http')) {
        payload.profile_img_url = editFormData.profile_img_url;
      }

      if (editFormData.old_password && editFormData.new_password) {
        payload.old_password = editFormData.old_password;
        payload.new_password = editFormData.new_password;
      }

      console.log("updateProfileAction Payload:", payload);
      const res = await updateProfileAction(payload);
      console.log("updateProfileAction Response:", res);

      if (res.success) {
        toast.success("Profile updated successfully");
        setIsEditing(false);
        const refreshed = await fetchProfileAction();
        if (refreshed.success && refreshed.data) {
          const profileData = refreshed.data;
          setUser(profileData);
          const parsed = getCountryAndPhone(profileData.phone_number || "");
          setSelectedCountry(parsed.country);
          setEditFormData(prev => ({
            ...prev,
            first_name: profileData.first_name || "",
            last_name: profileData.last_name || "",
            phone_number: parsed.phone,
            profile_img_url: profileData.profile_img_url || ""
          }));
          window.dispatchEvent(new CustomEvent("profile-updated"));
        }
      } else {
        toast.error(res?.error || "Failed to update profile");
      }
    } catch (err: any) {
      console.error("Error updating profile:", err);
      toast.error(err?.message || "Failed to update profile");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUpdating(true);
      let uploadFile: File = file;
      const isHeic = file.type === "image/heic" || file.type === "image/heif"
        || file.name.toLowerCase().endsWith(".heic")
        || file.name.toLowerCase().endsWith(".heif");

      if (isHeic) {
        toast.info("Converting HEIC image, please wait...");
        const heic2any = (await import("heic2any")).default;
        const converted = await heic2any({ blob: file, toType: "image/jpeg", quality: 0.92 });
        const convertedBlob = Array.isArray(converted) ? converted[0] : converted;
        const jpegName = file.name.replace(/\.heic$/i, ".jpg").replace(/\.heif$/i, ".jpg");
        uploadFile = new File([convertedBlob], jpegName, { type: "image/jpeg" });
      }

      const fileExt = uploadFile.name.split('.').pop();
      const fileNameWithoutExt = uploadFile.name.replace(/\.[^/.]+$/, "");
      const uniqueId = Math.floor(1000 + Math.random() * 9000);
      const uniqueFileName = `${fileNameWithoutExt}_${uniqueId}.${fileExt}`;

      console.log("generateUploadUrlAction Payload:", { file_name: uniqueFileName, type: "profile" });
      const res = await generateUploadUrlAction(uniqueFileName, "profile");
      console.log("generateUploadUrlAction Response:", res);

      if (!res.success || !res.data) throw new Error(res.error || "Failed to generate upload URL");

      const { signed_url, file_path } = res.data;
      console.log("Uploading file to:", signed_url);
      const uploadRes = await fetch(signed_url, {
        method: "PUT",
        body: uploadFile,
        headers: { "Content-Type": uploadFile.type }
      });

      if (!uploadRes.ok) throw new Error("Failed to upload image");

      const updatePayload = {
        first_name: user?.first_name || "",
        last_name: user?.last_name || "",
        profile_img_url: file_path
      };
      console.log("updateProfileAction (Avatar) Payload:", updatePayload);
      const updateRes = await updateProfileAction(updatePayload);
      console.log("updateProfileAction (Avatar) Response:", updateRes);

      if (updateRes.success) {
        toast.success("Profile image updated");
        setEditFormData(prev => ({ ...prev, profile_img_url: file_path }));

        const refreshed = await fetchProfileAction();
        if (refreshed.success && refreshed.data) {
          setUser(refreshed.data);
          window.dispatchEvent(new CustomEvent("profile-updated"));
        }
      } else {
        throw new Error(updateRes.error || "Failed to save profile image");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile image");
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-2 sm:p-4 max-w-5xl mx-auto space-y-4 animate-in fade-in duration-500">
        <div className="space-y-2">
          <Skeleton className="h-4 w-36 rounded-md" />
          <Skeleton className="h-9 w-56 rounded-lg" />
        </div>
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    );
  }

  const currentUser = user || {
    first_name: "not found",
    last_name: "not found",
    email: "not found",
    phone_number: "0000000000",
    role: "not found",
    profile_img_url: ""
  };

  const formattedDisplayPhone = (currentUser.phone_number || "").startsWith("+1")
    ? (currentUser.phone_number || "").slice(2)
    : (currentUser.phone_number || "").startsWith("+")
      ? currentUser.phone_number
      : currentUser.phone_number || "Not provided";

  return (
    <div className="p-2 sm:px-4 sm:py-2 max-w-5xl mx-auto space-y-3.5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumb & Page Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Link href="/dashboard" className="hover:text-[#0064cb] transition-colors">
            Dashboard
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-semibold">Profile</span>
        </div>

        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            My Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage your personal information, contact details, and account security.
          </p>
        </div>
      </div>

      {/* Profile Header Card */}
      <Card className="border border-slate-200/80 shadow-sm rounded-2xl bg-white overflow-hidden py-0 gap-0">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative group shrink-0">
                <Avatar
                  onClick={() => {
                    if (currentUser.profile_img_url) {
                      setIsImagePreviewOpen(true);
                    }
                  }}
                  className={cn(
                    "w-20 h-20 sm:w-22 sm:h-22 border-2 border-slate-100 shadow-md rounded-2xl bg-slate-50 overflow-hidden transition-all duration-300",
                    currentUser.profile_img_url
                      ? "cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-95"
                      : ""
                  )}
                  title={currentUser.profile_img_url ? "Click to view full photo" : undefined}
                >
                  <AvatarImage src={currentUser.profile_img_url || undefined} className="object-cover w-full h-full" />
                  <AvatarFallback className="text-2xl font-bold bg-blue-50 text-[#0064cb]">
                    {(currentUser.first_name?.[0] || "?").toUpperCase()}
                    {(currentUser.last_name?.[0] || "").toUpperCase()}
                  </AvatarFallback>
                  {currentUser.profile_img_url && (
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl pointer-events-none">
                      <ZoomIn className="w-5 h-5 text-white drop-shadow-md" />
                    </div>
                  )}
                </Avatar>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleAvatarUpload}
                  className="hidden"
                  accept="image/*,.heic,.heif"
                />

                <Button
                  size="icon"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  disabled={isUpdating}
                  className="absolute -bottom-1.5 -right-1.5 h-7.5 w-7.5 rounded-full bg-[#0064cb] hover:bg-[#0052ae] text-white shadow-md border-2 border-white transition-all active:scale-90 cursor-pointer"
                  title="Upload photo"
                >
                  {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Camera className="w-3.5 h-3.5" />}
                </Button>
              </div>

              <div className="text-center sm:text-left space-y-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    {currentUser.first_name} {currentUser.last_name}
                  </h2>
                  <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 font-bold rounded-full text-[11px] flex gap-1 items-center uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {(currentUser.role || "user").toUpperCase()}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {currentUser.email}
                  </span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <img
                      src="https://flagcdn.com/w20/us.png"
                      alt="United States"
                      className="w-4 h-3 object-cover rounded-[2px]"
                    />
                    <span>+1 {formattedDisplayPhone}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-2.5">
              {isEditing ? (
                <>
                  <Button
                    variant="outline"
                    onClick={handleCancelEdit}
                    className="px-4 h-9 rounded-lg font-semibold border-slate-200 text-xs sm:text-sm text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleUpdateProfile}
                    disabled={isUpdating || !isFormChanged}
                    className="bg-[#0064cb] hover:bg-[#0052ae] disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 h-9 rounded-lg font-semibold text-xs sm:text-sm shadow-sm transition-all active:scale-95 flex gap-2 cursor-pointer"
                  >
                    {isUpdating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleStartEdit}
                  className="bg-[#0064cb] hover:bg-[#0052ae] text-white px-5 h-9.5 rounded-lg font-semibold text-sm shadow-sm transition-all active:scale-95 flex gap-2 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Details Card */}
      <Card className="border border-slate-200/80 shadow-sm rounded-2xl bg-white overflow-hidden py-0 gap-0">
        <CardHeader className="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
                <User className="w-4 h-4 text-[#0064cb]" />
              </div>
              <div>
                <span>Profile Information</span>
                <p className="text-xs font-normal text-slate-500 mt-0.5">
                  {isEditing ? "Update your personal details or verify a new email address." : "Your personal details and verified contact information."}
                </p>
              </div>
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {/* First Name */}
            <div className={cn(
              "space-y-1.5",
              !isEditing && "rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5"
            )}>
              <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                First Name
              </Label>
              {isEditing ? (
                <Input
                  placeholder="Enter first name"
                  value={editFormData.first_name}
                  onChange={(e) => setEditFormData(prev => ({ ...prev, first_name: e.target.value }))}
                  className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg px-3.5 text-sm font-medium transition-all"
                />
              ) : (
                <p className="text-sm font-semibold text-slate-900">{currentUser.first_name}</p>
              )}
            </div>

            {/* Last Name */}
            <div className={cn(
              "space-y-1.5",
              !isEditing && "rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5"
            )}>
              <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                Last Name
              </Label>
              {isEditing ? (
                <Input
                  placeholder="Enter last name"
                  value={editFormData.last_name}
                  onChange={(e) => setEditFormData(prev => ({ ...prev, last_name: e.target.value }))}
                  className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg px-3.5 text-sm font-medium transition-all"
                />
              ) : (
                <p className="text-sm font-semibold text-slate-900">{currentUser.last_name}</p>
              )}
            </div>

            {/* Email Address */}
            <div className={cn(
              "space-y-1.5",
              !isEditing && "rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5"
            )}>
              <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                Email Address
              </Label>
              {isEditing ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Enter new email"
                        value={emailToUpdate}
                        onChange={(e) => {
                          setEmailToUpdate(e.target.value);
                          setOtpSent(false);
                          setOtpValue("");
                          setOtpResendTimer(0);
                        }}
                        className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg pl-9 pr-3.5 text-sm font-medium transition-all"
                      />
                    </div>
                    {emailToUpdate !== currentUser.email && (
                      <Button
                        onClick={handleSendEmailOtp}
                        disabled={isSendingOtp || otpResendTimer > 0}
                        className="h-10 bg-[#0064cb] hover:bg-[#0052ae] text-white px-4 rounded-lg font-semibold text-xs sm:text-sm disabled:opacity-50 shrink-0 cursor-pointer"
                      >
                        {isSendingOtp
                          ? <Loader2 className="w-4 h-4 animate-spin" />
                          : otpResendTimer > 0
                            ? `Resend in ${Math.floor(otpResendTimer / 60)}:${(otpResendTimer % 60).toString().padStart(2, "0")}`
                            : otpSent
                              ? "Resend OTP"
                              : "Send OTP"}
                      </Button>
                    )}
                  </div>
                  {otpSent && (
                    <div className="flex gap-2 animate-in fade-in slide-in-from-top-2">
                      <Input
                        placeholder="Enter verification OTP"
                        value={otpValue}
                        onChange={(e) => setOtpValue(e.target.value)}
                        className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg px-3.5 text-sm font-medium transition-all flex-1"
                      />
                      <Button
                        onClick={handleVerifyEmailOtp}
                        disabled={isVerifyingOtp || !otpValue}
                        className="h-10 bg-emerald-600 hover:bg-emerald-700 text-white px-5 rounded-lg font-semibold text-xs sm:text-sm cursor-pointer"
                      >
                        {isVerifyingOtp ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0064cb] shrink-0" />
                  <p className="text-sm font-semibold text-slate-900 break-all">{currentUser.email}</p>
                </div>
              )}
            </div>

            {/* Phone Number */}
            <div className={cn(
              "space-y-1.5",
              !isEditing && "rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2.5"
            )}>
              <Label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                Phone Number
              </Label>
              {isEditing ? (
                <div className="relative flex items-center h-10 bg-slate-50/60 border border-slate-200 rounded-lg focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0064cb]/10 focus-within:border-[#0064cb] transition-all">
                  <div className="flex items-center gap-1.5 px-3 h-full rounded-l-lg bg-slate-100/70 border-r border-slate-200/80 transition-colors">
                    <img
                      src="https://flagcdn.com/w20/us.png"
                      alt="United States"
                      className="w-5 h-3.5 object-cover rounded-xs shadow-xs"
                    />
                    <span className="text-sm font-semibold text-slate-700">+1</span>
                  </div>

                  <div className="relative flex-1 h-full flex items-center">
                    <Phone className="absolute left-3 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Enter phone number"
                      value={editFormData.phone_number}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 15);
                        setEditFormData(prev => ({ ...prev, phone_number: digits }));
                      }}
                      className="w-full h-full bg-transparent outline-none border-none pl-9 pr-3 text-slate-800 font-medium placeholder-slate-400 text-sm"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0064cb] shrink-0" />
                  <img
                    src="https://flagcdn.com/w20/us.png"
                    alt="United States"
                    className="w-5 h-3.5 object-cover rounded-xs shadow-xs"
                  />
                  <span className="text-slate-600 font-semibold text-sm">+1</span>
                  <span className="text-sm font-semibold text-slate-900">
                    {formattedDisplayPhone}
                  </span>
                </div>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="pt-6 border-t border-slate-100 animate-in slide-in-from-top-2 duration-300">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center">
                  <Lock className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Security Credentials</h3>
                  <p className="text-xs text-slate-500">Leave password fields blank to keep your current password.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Old Password</Label>
                  <div className="relative">
                    <Input
                      type={showOldPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      value={editFormData.old_password}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, old_password: e.target.value }))}
                      className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg px-3.5 pr-10 text-sm transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOldPassword(!showOldPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      {showOldPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">New Password</Label>
                  <div className="relative">
                    <Input
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={editFormData.new_password}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, new_password: e.target.value }))}
                      className="h-10 bg-slate-50/60 border-slate-200 focus:bg-white focus:ring-2 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg px-3.5 pr-10 text-sm transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {currentUser.profile_img_url && (
        <Dialog open={isImagePreviewOpen} onOpenChange={setIsImagePreviewOpen}>
          <DialogContent className="max-w-2xl bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 flex flex-col items-center">
            <DialogHeader className="w-full flex flex-row items-center justify-between pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <DialogTitle className="text-lg font-bold text-slate-900">
                  Profile Picture
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-500">
                  {currentUser.first_name} {currentUser.last_name}
                </DialogDescription>
              </div>
            </DialogHeader>

            <div className="py-4 w-full flex items-center justify-center bg-slate-50/70 rounded-xl border border-slate-100 overflow-hidden">
              <img
                src={currentUser.profile_img_url}
                alt={`${currentUser.first_name} ${currentUser.last_name}`}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
              />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
