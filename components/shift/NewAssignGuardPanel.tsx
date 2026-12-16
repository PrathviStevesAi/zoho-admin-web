"use client";

import {
  clientFetchGuardsNewAction,
  FetchGuardsByLocationParams,
  SelectedPersonnelProfile
} from "@/lib/client-actions";

import { useState, useEffect, useCallback } from "react";
import { X, XCircle, Loader2, Star, Info } from "lucide-react";
import { fetchLocationAction } from "@/actions/dashboard.actions";
import useDebounceValue from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";
import { Pagination } from "@/components/table/pagination";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface GuardRates {
  per_hour_rate?: number;
  per_shift_rate?: number;
  travel_fee?: number;
  qc_flat_rate?: number;
}

interface NewAssignGuardPanelProps {
  onSelect: (guard: any, rates: GuardRates) => void;
  onClose: () => void;
  assigningGuardId?: string | null;
  isReassign?: boolean;
  initialRates?: {
    per_hour_rate?: number;
    per_shift_rate?: number;
    travel_fee?: number;
    qc_flat_rate?: number;
  };
  assignRole?: "lead_guard" | "standby_guard";
  personnel_profile_id?: string;
  selectedPersonnel?: SelectedPersonnelProfile | null;
}

export function NewAssignGuardPanel({ onSelect, onClose, assigningGuardId, isReassign, initialRates, assignRole, personnel_profile_id, selectedPersonnel }: NewAssignGuardPanelProps) {
  const [hourlyRate, setHourlyRate] = useState("");
  const [flatQcRate, setFlatQcRate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const activePersonnelProfileId = selectedPersonnel?.id || personnel_profile_id;

  const hourlyRateLabel = selectedPersonnel && selectedPersonnel.category !== "fastguard"
    ? `Per hour agreed rate paid to ${selectedPersonnel.name} ( ${selectedPersonnel.category === "agency" ? "Agency" : "Agent"} )`
    : "Per hour paid to Fastguard Guard";

  const flatQcRateLabel = selectedPersonnel && selectedPersonnel.category !== "fastguard"
    ? `Flat QC Rate paid to ${selectedPersonnel.name} ( ${selectedPersonnel.category === "agency" ? "Agency" : "Agent"} )`
    : "Flat QC Rate paid to Fastguard Standby Guard";
  const [filters, setFilters] = useState({
    country: "",
    state: "",
    city: "",
    service: "All",
    level: "All",
    account_status: "active"
  });
  const [locations, setLocations] = useState<{ countries: string[], states: string[], cities: string[] }>({
    countries: [],
    states: [],
    cities: []
  });
  const [guards, setGuards] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pagination, setPagination] = useState<{
    page: number;
    limit: number;
    total: number;
    total_pages: number;
  }>({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 1,
  });
  const [isLoadingGuards, setIsLoadingGuards] = useState(false);
  const debouncedSearchQuery = useDebounceValue(searchQuery, 500);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const loadLocations = async () => {
      const res = await fetchLocationAction(
        filters.country,
        filters.state,
        "approved",
        activePersonnelProfileId
      );
      if (res.success && res.data) {
        setLocations({
          countries: ["All Country", ...res.data.countries],
          states: ["All State", ...res.data.states],
          cities: ["All City", ...res.data.cities]
        });
      }
    };
    loadLocations();
  }, [filters.country, filters.state, activePersonnelProfileId]);

  const loadGuards = useCallback(async (page: number = 1) => {
    setIsLoadingGuards(true);
    const params: FetchGuardsByLocationParams = {
      account_status: filters.account_status || "active",
      page: page
    };

    if (debouncedSearchQuery && debouncedSearchQuery.trim()) {
      params.search = debouncedSearchQuery.trim();
    }

    if (filters.city && filters.city !== "All City") {
      params.cities = filters.city;
    }
    if (filters.state && filters.state !== "All State") {
      params.states = filters.state;
    }
    if (filters.country && filters.country !== "All Country") {
      params.country = filters.country;
    }

    if (filters.service && filters.service !== "All") {
      params.service = filters.service.toLowerCase();
    }

    if (filters.level && filters.level !== "All") {
      params.guard_level = filters.level;
    }

    if (activePersonnelProfileId) {
      params.personnel_profile_id = activePersonnelProfileId;
    }

    const res = await clientFetchGuardsNewAction(params);
    if (res.success && res.data) {
      setGuards(res.data);
      const limit = res.pagination?.limit || 10;
      const total = res.pagination?.total ?? res.data.length;
      const totalPages = res.pagination?.total_pages || Math.ceil(total / limit) || 1;
      setPagination({
        page: res.pagination?.page || page,
        limit,
        total,
        total_pages: totalPages
      });
    } else {
      setGuards([]);
      setPagination({
        page: 1,
        limit: 10,
        total: 0,
        total_pages: 1
      });
    }
    setIsLoadingGuards(false);
  }, [debouncedSearchQuery, filters, activePersonnelProfileId]);

  useEffect(() => {
    setCurrentPage(1);
    loadGuards(1);
  }, [debouncedSearchQuery, filters, activePersonnelProfileId, loadGuards]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    loadGuards(newPage);
  };

  const resetFields = () => {
    setHourlyRate("");
    setFlatQcRate("");
    setSearchQuery("");
    setFilters({
      country: "",
      state: "",
      city: "",
      service: "All",
      level: "All",
      account_status: "active"
    });
    setCurrentPage(1);
    setGuards([]);
    setPagination({
      page: 1,
      limit: 10,
      total: 0,
      total_pages: 1
    });
  };

  const handleClose = () => {
    resetFields();
    onClose();
  };

  useEffect(() => {
    resetFields();
  }, [assignRole, isReassign]);

  const handleSelectGuard = (guard: any) => {
    const rates: GuardRates = {};
    const hr = parseFloat(hourlyRate);
    const qc = parseFloat(flatQcRate);

    if (!isNaN(hr) && hr > 0) rates.per_hour_rate = hr;
    if (!isNaN(qc) && qc > 0) rates.qc_flat_rate = qc;

    onSelect(guard, rates);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-start sm:items-center gap-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-[#0f172a]">
            {isReassign
              ? (assignRole === "standby_guard" ? "Re-Assign Standby Guard" : "Re-Assign Lead Guard")
              : (assignRole === "standby_guard" ? "Select Standby Guard" : "Select Lead Guard")}
          </h2>
          {selectedPersonnel && (
            <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 px-2.5 py-1 sm:py-0.5 rounded-lg sm:rounded-full text-[11px] sm:text-xs font-semibold bg-blue-50 text-[#0064cb] border border-blue-200 max-w-full">
              <span className="text-slate-500 font-normal">Provider:</span>
              <span className="font-bold">{selectedPersonnel.name}</span>
              <span className="text-[10px] text-slate-400">({selectedPersonnel.categoryLabel || selectedPersonnel.category})</span>
            </span>
          )}
        </div>
        <button
          onClick={handleClose}
          className="p-1 text-slate-500 hover:text-slate-800 transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 sm:px-6 pb-4 border-b border-slate-100 space-y-3">
        {isReassign ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="space-y-1.5 md:col-span-6 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Search</Label>
              <div className="relative w-full">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name or email..."
                  className="w-full h-10 bg-white border-slate-200 focus:border-[#0064cb] focus:ring-[#0064cb]/10 rounded-lg text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-800"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-3 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Status</Label>
              <Select
                value={filters.account_status}
                onValueChange={(val) => {
                  setFilters(prev => ({ ...prev, account_status: val }));
                }}
              >
                <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg cursor-pointer">
                  <SelectValue placeholder="Active" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                  <SelectItem value="all" className="cursor-pointer">All</SelectItem>
                  <SelectItem value="active" className="cursor-pointer">Active</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5 md:col-span-3 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Guard Level</Label>
              <Select
                value={filters.level}
                onValueChange={(val) => {
                  setFilters(prev => ({ ...prev, level: val }));
                }}
              >
                <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg cursor-pointer">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="space-y-1.5 md:col-span-4 w-full">
              <Label className="text-[13px] font-medium text-slate-700">
                {assignRole === "standby_guard" ? flatQcRateLabel : hourlyRateLabel}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">$</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={assignRole === "standby_guard" ? flatQcRate : hourlyRate}
                  onChange={(e) => assignRole === "standby_guard" ? setFlatQcRate(e.target.value) : setHourlyRate(e.target.value)}
                  placeholder="0.00"
                  className="h-10 pl-7 bg-white border-slate-200 focus:border-[#0064cb] focus:ring-[#0064cb]/10 rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-5 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Search</Label>
              <div className="relative w-full">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name or email..."
                  className="w-full h-10 bg-white border-slate-200 focus:border-[#0064cb] focus:ring-[#0064cb]/10 rounded-lg text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-800"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-3 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Status</Label>
              <Select
                value={filters.account_status}
                onValueChange={(val) => {
                  setFilters(prev => ({ ...prev, account_status: val }));
                }}
              >
                <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg cursor-pointer">
                  <SelectValue placeholder="Active" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                  <SelectItem value="all" className="cursor-pointer">All</SelectItem>
                  <SelectItem value="active" className="cursor-pointer">Active</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => setShowMobileFilters(prev => !prev)}
            className="md:hidden h-10 px-4 rounded-lg font-bold text-xs border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
          >
            <span>{showMobileFilters ? "Hide Filters" : "Show Filters"}</span>
            <span className={`transition-transform duration-200 text-[9px] ${showMobileFilters ? "rotate-180" : ""}`}>▼</span>
          </button>
        </div>

        <div className={cn(
          isReassign ? "grid grid-cols-1 md:grid-cols-4 gap-4 md:grid" : "grid grid-cols-1 md:grid-cols-5 gap-4 md:grid",
          showMobileFilters ? "grid" : "hidden"
        )}>
          <div className="space-y-1.5 w-full">
            <Label className="text-[13px] font-medium text-slate-700">Country</Label>
            <Select
              value={filters.country}
              onValueChange={(val) => {
                setFilters(prev => ({ ...prev, country: val, state: "All State", city: "All City" }));
              }}
            >
              <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg">
                <SelectValue placeholder="Select Country" />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                {locations.countries.map(country => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 w-full">
            <Label className="text-[13px] font-medium text-slate-700">State</Label>
            <Select
              value={filters.state}
              onValueChange={(val) => {
                setFilters(prev => ({ ...prev, state: val, city: "All City" }));
              }}
            >
              <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg">
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                {locations.states.map(state => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 w-full">
            <Label className="text-[13px] font-medium text-slate-700">City</Label>
            <Select
              value={filters.city}
              onValueChange={(val) => {
                setFilters(prev => ({ ...prev, city: val }));
              }}
            >
              <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg">
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                {locations.cities.map(city => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5 w-full">
            <Label className="text-[13px] font-medium text-slate-700">Service</Label>
            <Select
              value={filters.service}
              onValueChange={(val) => {
                setFilters(prev => ({ ...prev, service: val }));
              }}
            >
              <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="both">Both</SelectItem>
                <SelectItem value="armed">Armed</SelectItem>
                <SelectItem value="unarmed">Unarmed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {!isReassign && (
            <div className="space-y-1.5 w-full">
              <Label className="text-[13px] font-medium text-slate-700">Guard Level</Label>
              <Select
                value={filters.level}
                onValueChange={(val) => {
                  setFilters(prev => ({ ...prev, level: val }));
                }}
              >
                <SelectTrigger className="w-full !h-10 bg-white border-slate-200 focus:ring-[#0064cb]/10 focus:border-[#0064cb] rounded-lg">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent className="bg-white border-slate-200 shadow-xl z-[200]">
                  <SelectItem value="All">All</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 sm:px-6 pb-4 space-y-2.5">
        <div className="border border-slate-200 rounded-lg overflow-hidden flex flex-col min-h-[240px] sm:min-h-[300px] bg-white shadow-sm">
          <Table className={guards.length > 0 || isLoadingGuards ? "border-collapse min-w-[1200px]" : "border-collapse w-full"} scrollbarClass="custom-scrollbar-visible">
            <TableHeader className="bg-white sticky top-0 z-20">
              <TableRow className="hover:bg-transparent border-b border-slate-100">
                <TableHead className="w-[140px] py-4 px-6 text-[11px] font-bold text-slate-700 uppercase tracking-wider border-r border-slate-100">ACTION</TableHead>
                <TableHead className="w-[80px] text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100 text-center">#</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100">NAME</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100">EMAIL</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100">PHONE NO.</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100">
                  <div className="flex items-center gap-1">
                    GUARD LEVEL
                    <Info className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100 text-center">ARMED</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100 text-center">UNARMED</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6 border-r border-slate-100">ADDRESS</TableHead>
                <TableHead className="text-[11px] font-bold text-slate-700 uppercase tracking-wider py-4 px-6">STATUS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingGuards ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index} className="border-b border-slate-50">
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-6 w-24 rounded-lg" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50 text-center">
                      <Skeleton className="h-4 w-6 mx-auto" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-4 w-28" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-4 w-36" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-4 w-16" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50 text-center">
                      <Skeleton className="h-4 w-10 mx-auto" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50 text-center">
                      <Skeleton className="h-4 w-10 mx-auto" />
                    </TableCell>
                    <TableCell className="py-4 px-6 border-r border-slate-50/50">
                      <Skeleton className="h-4 w-40" />
                    </TableCell>
                    <TableCell className="py-4 px-6">
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : guards.length > 0 ? (
                guards.map((guard, index) => (
                  <TableRow key={guard.guard_id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <TableCell className="py-5 px-6 border-r border-slate-50/50">
                      <button
                        onClick={() => handleSelectGuard(guard)}
                        disabled={assigningGuardId === guard.guard_id}
                        className="cursor-pointer text-[13px] font-bold text-[#0064cb] hover:text-[#0052ae] flex items-center gap-2 transition-all disabled:opacity-50"
                      >
                        {assigningGuardId === guard.guard_id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                        Select Guard
                      </button>
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-800 py-5 px-6 border-r border-slate-50/50 text-center">
                      {(pagination.page - 1) * pagination.limit + index + 1}
                    </TableCell>
                    <TableCell className="text-[13px] font-medium text-slate-600 py-5 px-6 border-r border-slate-50/50">
                      {guard.first_name} {guard.last_name}
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-700 py-5 px-6 border-r border-slate-50/50">
                      {guard.email}
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-700 py-5 px-6 border-r border-slate-50/50">
                      {guard.phone_number || "-"}
                    </TableCell>
                    <TableCell className="py-5 px-6 border-r border-slate-50/50">
                      <div className="flex items-center gap-1">
                        {guard.guard_level === 3 ? (
                          <>
                            <Star className="w-4 h-4 fill-purple-600 text-purple-600" />
                            <Star className="w-4 h-4 fill-purple-600 text-purple-600" />
                            <Star className="w-4 h-4 fill-purple-600 text-purple-600" />
                          </>
                        ) : guard.guard_level === 2 ? (
                          <>
                            <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                            <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                          </>
                        ) : guard.guard_level === 1 ? (
                          <>
                            <Star className="w-4 h-4 fill-green-600 text-green-600" />
                          </>
                        ) : (
                          <span className="text-slate-400 text-xs font-medium">---</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-700 py-5 px-6 border-r border-slate-50/50 text-center">
                      {guard.armed ? "Yes" : "No"}
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-700 py-5 px-6 border-r border-slate-50/50 text-center">
                      {guard.unarmed ? "Yes" : "No"}
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-700 py-5 px-6 border-r border-slate-50/50">
                      {guard.address || "-"}
                    </TableCell>
                    <TableCell className="py-5 px-6">
                      {(() => {
                        const statusVal = guard.account_status
                          ? String(guard.account_status).toLowerCase()
                          : (guard.status === true || guard.status === "active")
                            ? "active"
                            : "inactive";
                        return (
                          <span className={cn(
                            "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                            statusVal === "active"
                              ? "bg-green-50 text-green-600"
                              : statusVal === "inactive"
                                ? "bg-amber-50 text-amber-600"
                                : statusVal === "blocked"
                                  ? "bg-red-50 text-red-600"
                                  : "bg-slate-100 text-slate-600"
                          )}>
                            {statusVal}
                          </span>
                        );
                      })()}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={10} className="py-8 text-center text-slate-700">No guards found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          {pagination.total > 0 && (
            <Pagination
              page={currentPage}
              totalPages={pagination.total_pages}
              totalItems={pagination.total}
              limit={pagination.limit}
              onPageChange={handlePageChange}
              isPending={isLoadingGuards}
            />
          )}
        </div>
      </div>

      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-white">
        <button
          onClick={handleClose}
          className="cursor-pointer h-9 px-5 rounded-lg text-[15px] font-bold text-[#0064cb] hover:bg-blue-50 transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
