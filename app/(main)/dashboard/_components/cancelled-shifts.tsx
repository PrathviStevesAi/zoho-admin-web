"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Pagination, Record } from "@/types/dashboard.types";
import { Search } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/table/data-table";
import { ExportButton } from "@/components/table/export-button";
import { invoiceSkeletonColumns } from "@/features/invoice/invoice.skeleton";
import { useInfiniteSearch } from "@/hooks/use-infinite-data";
import { clientFetchCancelledShiftAction } from "@/lib/client-actions";
import { GenericRowSkeleton } from "@/components/skeletons/generic-row-skeleton";
import { precheckTableColumns } from "@/features/invoice/precheck.table";
import { useDashboard } from "../dashboard-context";
import { Pagination as PaginationComponent } from "@/components/table/pagination";

const EMPTY_PAGINATION: Pagination = { page: 1, limit: 10, total: 0, total_pages: 0 };
const EMPTY_DATA: Record[] = [];

export function CancelledShifts() {
  const searchParams = useSearchParams();
  const { dispatchData, isPending: isDashboardPending, setIsFetching } = useDashboard();
  const dateFrom = searchParams.get("date_from") || "";
  const dateTo = searchParams.get("date_to") || "";

  const categoryData = dispatchData?.shift_cancelled;
  const initialData = categoryData?.data || EMPTY_DATA;
  const initialPagination = categoryData?.pagination || EMPTY_PAGINATION;

  const {
    displayedData,
    searchTerm,
    setSearchTerm,
    isPending,
    page,
    totalPages,
    total,
    limit,
    goToPage,
  } = useInfiniteSearch<Record>(
    initialData,
    initialPagination,
    clientFetchCancelledShiftAction,
    500,
    dateFrom,
    dateTo
  );

  useEffect(() => {
    if (setIsFetching) setIsFetching(isPending);
  }, [isPending, setIsFetching]);

  return (
    <Card className="w-full h-[460px] sm:h-[510px] border-border rounded-sm bg-card shadow-sm flex flex-col gap-2">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-0 px-4 sm:px-7 py-3 sm:py-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-[19px] font-bold shrink-0 text-red-500">Cancelled Shifts</CardTitle>
          <span className="text-base sm:text-[19px] text-slate-900 whitespace-nowrap shrink-0">
            [ {total} ]
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto shrink-0">
          <div className="relative flex-1 sm:w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="pl-9 h-10 w-full"
            />
          </div>
          <ExportButton data={displayedData} columns={precheckTableColumns} fileName="Cancelled_Shifts" />
        </div>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col min-h-0">
        {isPending || isDashboardPending ? (
          Array.from({ length: 5 }).map((_, i) => (
            <GenericRowSkeleton
              key={i}
              columns={invoiceSkeletonColumns}
            />
          ))
        ) : (
          <DataTable columns={precheckTableColumns} data={displayedData} emptyMessage="No cancelled shifts found." />
        )}
      </CardContent>
      <PaginationComponent
        page={page}
        totalPages={totalPages}
        totalItems={total}
        limit={limit}
        onPageChange={goToPage}
        isPending={isPending}
      />
    </Card>
  );
}
