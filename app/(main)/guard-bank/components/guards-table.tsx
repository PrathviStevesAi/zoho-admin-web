"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FormattedDate } from "@/components/ui/formatted-date";
import { Skeleton } from "@/components/ui/skeleton";
import { Phone, Calendar, Eye, Users, MapPin, Loader2 } from "lucide-react";

interface GuardsTableProps {
  guards: any[];
  currentPage: number;
  pageSize: number;
  onView?: (guard: any) => void;
  loading: boolean;
  viewingGuardId?: string | null;
}

export function GuardsTable({ guards, currentPage, pageSize, onView, loading, viewingGuardId }: GuardsTableProps) {
  const safeGuards = Array.isArray(guards) ? guards.filter(g => g && typeof g === "object") : [];

  const getSafeString = (val: any, fallback = "-") => {
    if (typeof val === "string") return val.trim() || fallback;
    if (typeof val === "number") return String(val);
    return fallback;
  };

  return (
    <div className="mt-5">
      <div className="rounded-xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <Table className="min-w-[850px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-slate-200/80 bg-slate-50/90">
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider w-14">No.</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Full Name</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Phone</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">City</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">State</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Country</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Submit On</TableHead>
                <TableHead className="py-3.5 px-4 text-[11px] font-bold text-slate-500 uppercase tracking-wider text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i} className="border-none">
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-4 w-5" /></TableCell>
                    <TableCell className="px-4 py-3.5">
                      <div className="space-y-1.5">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-36" />
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-4 w-28" /></TableCell>
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-4 w-14" /></TableCell>
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-5 w-24 rounded-md" /></TableCell>
                    <TableCell className="px-4 py-3.5"><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell className="px-4 py-3.5 text-right"><Skeleton className="h-8 w-16 rounded-lg ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : safeGuards.length === 0 ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell colSpan={8} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200/70 flex items-center justify-center mb-3">
                        <Users className="w-5 h-5 text-slate-400" />
                      </div>
                      <p className="text-sm font-semibold text-slate-800">No new guards found</p>
                      <p className="text-xs text-slate-500 mt-0.5">Try adjusting your search or location filters.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                safeGuards.map((guard, idx) => {
                  const firstName = typeof guard.first_name === "string" ? guard.first_name.trim() : "";
                  const lastName = typeof guard.last_name === "string" ? guard.last_name.trim() : "";
                  const fullName = `${firstName} ${lastName}`.trim() || "-";
                  const email = typeof guard.email === "string" ? guard.email.trim() : "";

                  return (
                    <TableRow
                      key={guard.id || idx}
                      className="hover:bg-blue-50/35 border-none transition-colors group"
                    >
                      <TableCell className="px-4 py-3.5 text-xs font-semibold text-slate-400 tabular-nums">
                        {idx + 1 + (currentPage - 1) * pageSize}
                      </TableCell>
                      <TableCell className="px-4 py-3.5">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate leading-tight">
                            {fullName}
                          </p>
                          {email && (
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">
                              {email}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 tabular-nums">
                          <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{getSafeString(guard.phone_number)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{getSafeString(guard.city)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-sm font-medium text-slate-700">
                        {getSafeString(guard.state)}
                      </TableCell>
                      <TableCell className="px-4 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100/80 border border-slate-200/60 text-xs font-medium text-slate-700">
                          {getSafeString(guard.country)}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 tabular-nums">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {guard.created_at && (typeof guard.created_at === "string" || guard.created_at instanceof Date) ? (
                            <FormattedDate date={guard.created_at} includeTime={false} />
                          ) : (
                            "-"
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="px-4 py-3.5 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={Boolean(viewingGuardId)}
                          onClick={() => onView?.(guard)}
                          className="h-8 px-3 bg-blue-50/70 text-[#0064cb] border-blue-200/80 hover:bg-[#0064cb] hover:text-white hover:border-[#0064cb] text-xs font-semibold rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                          {viewingGuardId === guard.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Eye className="w-3.5 h-3.5" />
                          )}
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
