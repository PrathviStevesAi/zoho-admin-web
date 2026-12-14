"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { FileText, ClipboardCheck, Activity, CheckCircle2 } from "lucide-react";
import { DispatchSummary } from "./_components/dispatch-summary";
import { CancelledInvoices } from "./_components/cancelled-invoices";
import { CancelledShifts } from "./_components/cancelled-shifts";

interface DashboardViewProps {
    invoice: React.ReactNode;
    precheck: React.ReactNode;
    inprogress: React.ReactNode;
    finished: React.ReactNode;
    planned: React.ReactNode;
    arrival: React.ReactNode;
    created: React.ReactNode;
    accepted: React.ReactNode;
    refused: React.ReactNode;
    abandon: React.ReactNode;
    approved: React.ReactNode;
    notapproved: React.ReactNode;
    completeinvoice: React.ReactNode;
}

export function DashboardView({
    invoice,
    precheck,
    inprogress,
    finished,
    planned,
    arrival,
    created,
    accepted,
    refused,
    approved,
    notapproved,
    completeinvoice,
}: DashboardViewProps) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const currentView = searchParams.get("view") || "guard-management";

    if (pathname !== "/dashboard") return null;

    return (
        <div className="relative">
            {currentView !== "guard-management" && <DispatchSummary />}
            {currentView === "guard-management" ? (
                <div className="space-y-10 transition-all duration-300">
                    {/* Invoice Section */}
                    <div>
                        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 mt-1">
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-r from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                            <div className="flex items-center gap-2.5 shrink-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0064cb] text-white flex items-center justify-center shadow-sm shadow-blue-200">
                                    <FileText className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                                    Invoice
                                </h2>
                            </div>
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-l from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div key="invoice">{invoice}</div>
                            <div key="created">{created}</div>
                        </div>
                    </div>

                    {/* Shift Confirmation Section */}
                    <div>
                        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-r from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                            <div className="flex items-center gap-2.5 shrink-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0064cb] text-white flex items-center justify-center shadow-sm shadow-blue-200">
                                    <ClipboardCheck className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                                    Shift Confirmation
                                </h2>
                            </div>
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-l from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div key="planned">{planned}</div>
                            <div key="accepted">{accepted}</div>
                            <div key="refused" className="lg:col-span-2">{refused}</div>
                        </div>
                    </div>

                    {/* Active Shifts Section */}
                    <div>
                        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-r from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                            <div className="flex items-center gap-2.5 shrink-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0064cb] text-white flex items-center justify-center shadow-sm shadow-blue-200">
                                    <Activity className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                                    Active Shifts
                                </h2>
                            </div>
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-l from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div key="arrival">{arrival}</div>
                            <div key="precheck">{precheck}</div>
                            <div key="inprogress" className="lg:col-span-2">{inprogress}</div>
                        </div>
                    </div>

                    {/* Complete Shifts Section */}
                    <div>
                        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-r from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                            <div className="flex items-center gap-2.5 shrink-0">
                                <div className="w-8 h-8 rounded-lg bg-[#0064cb] text-white flex items-center justify-center shadow-sm shadow-blue-200">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                                    Complete Shifts
                                </h2>
                            </div>
                            <div className="h-[1.5px] flex-1 max-w-[100px] sm:max-w-[180px] bg-gradient-to-l from-transparent via-[#0064cb]/40 to-[#0064cb]" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div key="finished">{finished}</div>
                            <div key="notapproved">{notapproved}</div>
                            <div key="approved" className="lg:col-span-2">{approved}</div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-300">
                    <div key="cancelledinvoice"><CancelledInvoices /></div>
                    <div key="completeinvoice">{completeinvoice}</div>
                    <div key="cancelledshifts" className="lg:col-span-2"><CancelledShifts /></div>
                </div>
            )}
        </div>
    );
}
