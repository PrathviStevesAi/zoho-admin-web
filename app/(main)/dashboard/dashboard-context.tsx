"use client";

import React, { createContext, useContext, useTransition, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  clientFetchOperationDashboardAction,
  clientFetchDispatchDashboardAction,
  clientFetchAcceptedShiftAction,
  clientFetchRefusedShiftAction,
  clientFetchInvoicesAction,
  clientFetchCancelledShiftAction,
} from "@/lib/client-actions";

interface DashboardDataCategory {
    data: any[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        total_pages: number;
    };
}

interface OperationDashboardData {
    new_project?: DashboardDataCategory;
    in_progress?: DashboardDataCategory;
    shift_planned?: DashboardDataCategory;
    shift_arrival?: DashboardDataCategory;
    shift_pre_check_in?: DashboardDataCategory;
    shift_in_progress?: DashboardDataCategory;
    shift_finished?: DashboardDataCategory;
    shift_approved?: DashboardDataCategory;
    shift_not_approved?: DashboardDataCategory;
}

interface DispatchDashboardData {
    shift_accepted?: DashboardDataCategory;
    shift_refused?: DashboardDataCategory;
    complete?: DashboardDataCategory;
    project_cancelled?: DashboardDataCategory;
    shift_cancelled?: DashboardDataCategory;
}

interface DashboardContextType {
    isPending: boolean;
    startTransition: React.TransitionStartFunction;
    loadingMessage: string;
    setLoadingMessage: (msg: string) => void;
    isFetching: boolean;
    setIsFetching: (fetching: boolean) => void;
    operationData: OperationDashboardData | null;
    dispatchData: DispatchDashboardData | null;
    isInitialLoading: boolean;
    dashboardFailed: boolean;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
    const searchParams = useSearchParams();
    const currentView = searchParams.get("view") || "guard-management";

    const [isPending, startTransition] = useTransition();
    const [loadingMessage, setLoadingMessage] = useState("Updating Dashboard...");
    const [isFetching, setIsFetching] = useState(false);
    const [operationData, setOperationData] = useState<OperationDashboardData | null>(null);
    const [dispatchData, setDispatchData] = useState<DispatchDashboardData | null>(null);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [operationFailed, setOperationFailed] = useState(false);
    const [dispatchFailed, setDispatchFailed] = useState(false);

    const dashboardFailed = currentView === "guard-management" ? operationFailed : dispatchFailed;

    useEffect(() => {
        async function fetchDashboardData() {
            try {
                const resolveDispatchData = async (dispatchRes: { success: boolean; data?: any }) => {
                    const baseData: DispatchDashboardData =
                        dispatchRes.success && dispatchRes.data ? { ...dispatchRes.data } : {};

                    const needsAccepted =
                        !baseData.shift_accepted?.data || baseData.shift_accepted.data.length === 0;
                    const needsRefused =
                        !baseData.shift_refused?.data || baseData.shift_refused.data.length === 0;

                    if (needsAccepted || needsRefused) {
                        const [acceptedRes, refusedRes] = await Promise.all([
                            needsAccepted ? clientFetchAcceptedShiftAction(1) : Promise.resolve(null),
                            needsRefused ? clientFetchRefusedShiftAction(1) : Promise.resolve(null),
                        ]);

                        if (acceptedRes && acceptedRes.success && Array.isArray(acceptedRes.data)) {
                            baseData.shift_accepted = {
                                data: acceptedRes.data,
                                pagination: acceptedRes.pagination || {
                                    page: 1,
                                    limit: 10,
                                    total: acceptedRes.data.length,
                                    total_pages: 1,
                                },
                            };
                        }
                        if (refusedRes && refusedRes.success && Array.isArray(refusedRes.data)) {
                            baseData.shift_refused = {
                                data: refusedRes.data,
                                pagination: refusedRes.pagination || {
                                    page: 1,
                                    limit: 10,
                                    total: refusedRes.data.length,
                                    total_pages: 1,
                                },
                            };
                        }
                    }

                    return baseData;
                };

                if (currentView === "guard-management") {
                    setIsInitialLoading(true);
                    setOperationFailed(false);
                    const [operationRes, dispatchRes] = await Promise.all([
                        clientFetchOperationDashboardAction(),
                        clientFetchDispatchDashboardAction(),
                    ]);
                    if (operationRes.success && operationRes.data) {
                        setOperationData(operationRes.data);
                        setOperationFailed(false);
                    } else {
                        setOperationFailed(true);
                    }
                    const mergedDispatch = await resolveDispatchData(dispatchRes);
                    setDispatchData(mergedDispatch);
                } else if (currentView === "shift-management") {
                    setIsInitialLoading(true);
                    setDispatchFailed(false);
                    const [dispatchRes, cancelledInvRes, cancelledShiftRes] = await Promise.all([
                        clientFetchDispatchDashboardAction(),
                        clientFetchInvoicesAction(1, "", "", "", "project_cancelled"),
                        clientFetchCancelledShiftAction(1),
                    ]);
                    const mergedDispatch = await resolveDispatchData(dispatchRes);
                    if (cancelledInvRes.success && Array.isArray(cancelledInvRes.data)) {
                        mergedDispatch.project_cancelled = {
                            data: cancelledInvRes.data,
                            pagination: cancelledInvRes.pagination || {
                                page: 1,
                                limit: 10,
                                total: cancelledInvRes.data.length,
                                total_pages: 1,
                            },
                        };
                    }
                    if (cancelledShiftRes.success && Array.isArray(cancelledShiftRes.data)) {
                        mergedDispatch.shift_cancelled = {
                            data: cancelledShiftRes.data,
                            pagination: cancelledShiftRes.pagination || {
                                page: 1,
                                limit: 10,
                                total: cancelledShiftRes.data.length,
                                total_pages: 1,
                            },
                        };
                    }
                    if (
                        dispatchRes.success ||
                        mergedDispatch.shift_accepted ||
                        mergedDispatch.shift_refused ||
                        mergedDispatch.project_cancelled ||
                        mergedDispatch.shift_cancelled
                    ) {
                        setDispatchData(mergedDispatch);
                        setDispatchFailed(false);
                    } else {
                        setDispatchFailed(true);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
                if (currentView === "guard-management") {
                    setOperationFailed(true);
                } else {
                    setDispatchFailed(true);
                }
            } finally {
                setIsInitialLoading(false);
            }
        }

        fetchDashboardData();
    }, [currentView]);

    return (
        <DashboardContext.Provider value={{
            isPending: isPending || isInitialLoading, startTransition, loadingMessage, setLoadingMessage,
            isFetching, setIsFetching,
            operationData, dispatchData, isInitialLoading, dashboardFailed
        }}>
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const context = useContext(DashboardContext);
    if (!context) {
        throw new Error("useDashboard must be used within a DashboardProvider");
    }
    return context;
}
