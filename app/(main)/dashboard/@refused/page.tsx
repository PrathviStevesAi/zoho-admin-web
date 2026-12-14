"use client";

import Refused from "./refused";
import { useDashboard } from "../dashboard-context";

export default function RefusedPage() {
    const { operationData, dispatchData } = useDashboard();

    const categoryData = operationData?.shift_refused ?? dispatchData?.shift_refused;
    const initialData = categoryData?.data || [];
    const pagination = categoryData?.pagination || { page: 1, limit: 10, total: 0, total_pages: 0 };

    return <Refused initialData={initialData} pagination={pagination} />;
}
