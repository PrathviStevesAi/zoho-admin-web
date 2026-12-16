"use client";

import { useEffect, useState, useRef } from "react";
import { fetchShiftCountsAction, fetchDispatchViewShiftsAction } from "@/actions/dashboard.actions";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, getStatusBadgeClass, formatStatus } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
    Search,
    XCircle,
    MapPin,
    Clock,
    Layers,
    CheckCircle2,
    AlertTriangle,
    ClipboardList,
    ExternalLink,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface SummaryCardProps {
    label: string;
    value: string | number;
    variant?: "default" | "success" | "warning";
    onClick?: () => void;
}

function SummaryCard({ label, value, variant = "default", onClick }: SummaryCardProps) {
    const variants = {
        default: "bg-slate-50 border-slate-100",
        success: "bg-emerald-50/50 border-emerald-100/50",
        warning: "bg-rose-50/50 border-rose-100/50"
    };

    const textVariants = {
        default: "text-slate-800",
        success: "text-emerald-600",
        warning: "text-rose-600"
    };

    const valueVariants = {
        default: "text-slate-900",
        success: "text-emerald-700",
        warning: "text-rose-700"
    };

    return (
        <Card
            className={cn("border shadow-none rounded-xl transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer", variants[variant])}
            onClick={onClick}
        >
            <CardContent className="p-3.5 sm:p-5 flex flex-col gap-1.5 sm:gap-2">
                <span className={cn("text-xs sm:text-sm font-semibold tracking-wider", textVariants[variant])}>
                    {label}
                </span>
                <span className={cn("text-lg font-bold", valueVariants[variant])}>
                    {typeof value === "number" ? value.toLocaleString() : value}
                </span>
            </CardContent>
        </Card>
    );
}

export function DispatchSummary() {
    const router = useRouter();
    const [counts, setCounts] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedType, setSelectedType] = useState("");
    const [selectedLabel, setSelectedLabel] = useState("Information");
    const [selectedVariant, setSelectedVariant] = useState<"default" | "success" | "warning">("default");
    const [dialogData, setDialogData] = useState<any[]>([]);
    const [isDialogLoading, setIsDialogLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const skipNextSearchEffect = useRef(false);

    useEffect(() => {
        async function loadCounts() {
            const res = await fetchShiftCountsAction();
            if (res.success) {
                setCounts(res.data);
            }
            setIsLoading(false);
        }
        loadCounts();
    }, []);

    const fetchDialogData = async (type: string, search: string = "") => {
        setIsDialogLoading(true);
        const res = await fetchDispatchViewShiftsAction(type, 1, search);
        if (res.success) {
            setDialogData(res.data || []);
        } else {
            setDialogData([]);
        }
        setIsDialogLoading(false);
    };

    const handleCardClick = (label: string, variant: "default" | "success" | "warning") => {
        let type = "";
        switch (label) {
            case "All Shifts":
                type = "all_shifts";
                break;
            case "Finished Shifts":
                type = "finished_shifts";
                break;
            case "Out of geofence":
                type = "out_of_geofence_shifts";
                break;
            case "Late to start":
                type = "late_to_start_shifts";
                break;
            case "Late to clock out":
                type = "late_to_end_shifts";
                break;
        }
        skipNextSearchEffect.current = true;
        setSelectedType(type);
        setSelectedLabel(label);
        setSelectedVariant(variant);
        setSearchQuery("");
        setDialogData([]);
        setIsDialogOpen(true);
        fetchDialogData(type, "");
    };

    useEffect(() => {
        if (!isDialogOpen || !selectedType) return;
        if (skipNextSearchEffect.current) {
            skipNextSearchEffect.current = false;
            return;
        }

        const delayDebounceFn = setTimeout(() => {
            fetchDialogData(selectedType, searchQuery);
        }, 450);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, isDialogOpen, selectedType]);

    if (isLoading) {
        return (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-[100px] w-full rounded-xl" />
                ))}
            </div>
        );
    }

    const data = counts || { scheduled: 0, finished: 0, late_shift_start: 0, late_shift_end: 0, out_of_geofence: 0 };

    const HeaderIcon =
        selectedVariant === "success"
            ? CheckCircle2
            : selectedVariant === "warning"
            ? AlertTriangle
            : Layers;

    const iconBadgeClass =
        selectedVariant === "success"
            ? "bg-emerald-50 text-emerald-600 border-emerald-200/80"
            : selectedVariant === "warning"
            ? "bg-rose-50 text-rose-600 border-rose-200/80"
            : "bg-blue-50 text-[#0064cb] border-blue-200/80";

    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                <SummaryCard label="All Shifts" value={data.scheduled} variant="default" onClick={() => handleCardClick("All Shifts", "default")} />
                <SummaryCard label="Finished Shifts" value={data.finished} variant="success" onClick={() => handleCardClick("Finished Shifts", "success")} />
                <SummaryCard label="Out of geofence" value={data.out_of_geofence} variant="warning" onClick={() => handleCardClick("Out of geofence", "warning")} />
                <SummaryCard label="Late to start" value={data.late_shift_start} variant="warning" onClick={() => handleCardClick("Late to start", "warning")} />
                <SummaryCard label="Late to clock out" value={data.late_shift_end} variant="warning" onClick={() => handleCardClick("Late to clock out", "warning")} />
            </div>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-[95vw] max-w-5xl max-h-[85vh] flex flex-col p-0 gap-0 overflow-hidden border-0 shadow-2xl rounded-2xl bg-white">
                    {/* Header */}
                    <DialogHeader className="px-6 py-4 border-b border-slate-100 bg-white shrink-0 space-y-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-8">
                            <div className="flex items-center gap-3">
                                <div className={cn("w-10 h-10 rounded-xl border flex items-center justify-center shrink-0", iconBadgeClass)}>
                                    <HeaderIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2.5">
                                        <DialogTitle className="text-lg font-bold text-slate-900">
                                            {selectedLabel}
                                        </DialogTitle>
                                        {!isDialogLoading && (
                                            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                                                {dialogData.length}
                                            </span>
                                        )}
                                    </div>
                                    <DialogDescription className="text-xs text-slate-500 mt-0.5">
                                        Click any shift row to open its full details.
                                    </DialogDescription>
                                </div>
                            </div>

                            <div className="relative w-full sm:w-72">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                <Input
                                    placeholder="Search shift, customer, invoice..."
                                    className="pl-9 pr-8 h-9 bg-slate-50/70 border-slate-200 rounded-lg text-sm focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery("")}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                                        aria-label="Clear search"
                                    >
                                        <XCircle className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </DialogHeader>

                    {/* Table Body */}
                    <div className="flex-1 overflow-auto min-h-[260px] bg-white">
                        <Table>
                            <TableHeader className="bg-slate-50/95 backdrop-blur-xs sticky top-0 z-10 border-b border-slate-200">
                                <TableRow className="hover:bg-transparent border-b border-slate-200">
                                    <TableHead className="w-[100px] py-3 px-5 text-[11px] font-bold text-slate-600 uppercase tracking-wider">Shift No</TableHead>
                                    <TableHead className="py-3 px-4 text-[11px] font-bold text-slate-600 uppercase tracking-wider">Customer & Invoice</TableHead>
                                    <TableHead className="py-3 px-4 text-[11px] font-bold text-slate-600 uppercase tracking-wider text-center">Status</TableHead>
                                    <TableHead className="py-3 px-4 text-[11px] font-bold text-slate-600 uppercase tracking-wider">Service Location</TableHead>
                                    <TableHead className="py-3 px-5 text-[11px] font-bold text-slate-600 uppercase tracking-wider">Schedule For</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className="divide-y divide-slate-100">
                                {isDialogLoading ? (
                                    Array.from({ length: 6 }).map((_, i) => (
                                        <TableRow key={i} className="border-b border-slate-100">
                                            <TableCell className="py-3.5 px-5"><Skeleton className="h-4 w-14 rounded" /></TableCell>
                                            <TableCell className="py-3.5 px-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <Skeleton className="h-4 w-36 rounded" />
                                                    <Skeleton className="h-3 w-24 rounded" />
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-3.5 px-4 text-center"><Skeleton className="h-6 w-20 rounded-full mx-auto" /></TableCell>
                                            <TableCell className="py-3.5 px-4"><Skeleton className="h-4 w-48 rounded" /></TableCell>
                                            <TableCell className="py-3.5 px-5"><Skeleton className="h-4 w-32 rounded" /></TableCell>
                                        </TableRow>
                                    ))
                                ) : dialogData.length === 0 ? (
                                    <TableRow className="hover:bg-transparent">
                                        <TableCell colSpan={5} className="py-16 text-center">
                                            <div className="flex flex-col items-center justify-center gap-2 text-slate-400">
                                                <ClipboardList className="w-10 h-10 text-slate-300" />
                                                <p className="text-sm font-semibold text-slate-600">No shifts found</p>
                                                <p className="text-xs text-slate-400">
                                                    {searchQuery ? "Try adjusting your search keyword." : "There are no shifts in this category."}
                                                </p>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    dialogData.map((shift, i) => (
                                        <TableRow
                                            key={shift.shift_id || i}
                                            className="hover:bg-blue-50/40 transition-colors cursor-pointer group"
                                            onClick={() => router.push(`/shift/view?shift_id=${shift.shift_id}`)}
                                        >
                                            <TableCell className="py-3.5 px-5 font-bold text-slate-900 group-hover:text-[#0064cb] transition-colors whitespace-nowrap">
                                                #{shift.shift_no}
                                            </TableCell>
                                            <TableCell className="py-3.5 px-4">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-semibold text-slate-800 group-hover:text-[#0064cb] transition-colors flex items-center gap-1.5">
                                                        {shift.customer_name || "-"}
                                                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#0064cb]" />
                                                    </span>
                                                    {shift.invoice_no && (
                                                        <span className="text-xs font-medium text-slate-500 mt-0.5">
                                                            {shift.invoice_no}
                                                        </span>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-3.5 px-4 text-center">
                                                <span className={getStatusBadgeClass(shift.shift_status || "")}>
                                                    {formatStatus(shift.shift_status || "")}
                                                </span>
                                            </TableCell>
                                            <TableCell className="py-3.5 px-4 max-w-[260px]" title={shift.shift_location}>
                                                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                                                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                    <span className="truncate">{shift.shift_location || "-"}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-3.5 px-5 whitespace-nowrap">
                                                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                                                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                    <span>{shift.start_time || "-"}</span>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between shrink-0">
                        <span className="text-xs font-medium text-slate-500">
                            {isDialogLoading
                                ? "Loading shifts..."
                                : `Showing ${dialogData.length} shift${dialogData.length === 1 ? "" : "s"}`}
                        </span>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setIsDialogOpen(false)}
                            className="h-8 px-4 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                            Close
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
