"use client";

import Accepted from "./accepted";
import { useDashboard } from "../dashboard-context";

export default function AcceptedPage() {
    const { operationData, dispatchData } = useDashboard();

    const categoryData = operationData?.shift_accepted ?? dispatchData?.shift_accepted;
    const initialData = categoryData?.data || [];
    const pagination = categoryData?.pagination || { page: 1, limit: 10, total: 0, total_pages: 0 };

    return <Accepted initialData={initialData} pagination={pagination} />;
}
