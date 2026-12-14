"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import {
  FetchResponse,
  BaseApiResponse,
  InvoiceData,
  Record,
  SingleFetchResponse,
} from "@/types/dashboard.types";

export async function fetchInvoicesAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
  status: string = "new_project"
): Promise<FetchResponse<InvoiceData>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/invoice/${status}/list?search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<InvoiceData>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchPreShiftCheckInAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_pre_check_in&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchInProgressShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_in_progress&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchFinishedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_finished&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchPlannedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_planned&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchArrivalShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_arrival&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchCreatedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_created&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchAcceptedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_accepted&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchRefusedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_refused&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchAbandonShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_abandon&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchApprovedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_approved&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchNotApprovedShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_not_approved&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await apiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchInvoiceDetailsAction(
  id: string,
): Promise<SingleFetchResponse<InvoiceData>> {
  try {
    const data = await apiFetch<{ success: boolean; data: InvoiceData }>(
      `/api/v1/invoice/${id}`,
    );
    return { success: true, data: data.data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function updateInvoicePaymentStatusAction(payload: {
  invoice_id: string;
  payment_status: string;
  reminder_date?: string;
  per_hour_rate?: number | string;
  per_shift_rate?: number | string;
}): Promise<{ success: boolean; error?: string }> {
  console.log("[updateInvoicePaymentStatusAction] Called with payload:", payload);
  try {
    const res = await apiFetch(`/api/v1/invoice/payment-status`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    console.log("[updateInvoicePaymentStatusAction] API success response:", res);
    return { success: true };
  } catch (error: any) {
    console.error("[updateInvoicePaymentStatusAction] API error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchInvoiceShiftsAction(
  invoiceId: string,
  view: string = "schedule"
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  const url = `/api/v1/invoice/${invoiceId}/shifts?view=${view}`;
  console.log("Fetching invoice shifts from:", url);
  try {
    const data = await apiFetch<{ success: boolean; data: any[] }>(url);
    console.log("Invoice shifts response data:", data);
    return { success: true, data: data.data };
  } catch (error: unknown) {
    console.error("Error fetching invoice shifts:", error);
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchShiftDetailsAction(
  shiftId: string,
  notificationId?: string,
): Promise<SingleFetchResponse<any>> {
  try {
    const endpoint = notificationId
      ? `/api/v1/shift/${shiftId}?notification_id=${notificationId}`
      : `/api/v1/shift/${shiftId}`;
    const fullUrl = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`;
    console.log("fetchShiftDetailsAction: Requesting URL:", fullUrl);

    const data = await apiFetch<{ success: boolean; data: any }>(endpoint);
    console.log("fetchShiftDetailsAction: Response data:", data);

    if (data.success && data.data && !data.data.invoice_id && data.data.invoice_no) {
      try {
        console.log(`fetchShiftDetailsAction: Looking up invoice ID for ${data.data.invoice_no}`);
        const searchRes = await apiFetch<{ success: boolean; data: any[] }>(
          `/api/v1/invoice/global-search?search=${encodeURIComponent(data.data.invoice_no)}`
        );
        if (searchRes.success && searchRes.data) {
          const match =
            searchRes.data.find(
              (item: any) =>
                item.type === "invoice" &&
                item.invoice_no?.toLowerCase() === data.data.invoice_no.toLowerCase() &&
                (data.data.customer_name
                  ? item.customer_name?.toLowerCase() === data.data.customer_name?.toLowerCase()
                  : true)
            ) ||
            searchRes.data.find(
              (item: any) =>
                item.type === "invoice" &&
                item.invoice_no?.toLowerCase() === data.data.invoice_no.toLowerCase()
            );
          if (match && match.invoice_id) {
            data.data.invoice_id = match.invoice_id;
            console.log(`fetchShiftDetailsAction: Successfully injected invoice_id: ${match.invoice_id}`);
          } else {
            console.warn(`fetchShiftDetailsAction: No matching invoice found in search results for: ${data.data.invoice_no}`);
          }
        }
      } catch (searchErr) {
        console.error("fetchShiftDetailsAction: Failed to fetch matching invoice details during lookup:", searchErr);
      }
    }

    return { success: true, data: data.data };
  } catch (error: any) {
    console.error("fetchShiftDetailsAction: Error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function deleteShiftAction(
  shiftId: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    await apiFetch(`/api/v1/shift/${shiftId}`, {
      method: "DELETE",
    });
    return { success: true };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function bulkDeleteShiftsAction(
  shiftIds: string[],
): Promise<{ success: boolean; error?: string }> {
  try {
    await apiFetch(`/api/v1/shift/`, {
      method: "DELETE",
      body: JSON.stringify({ shift_ids: shiftIds }),
    });
    return { success: true };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchSecurityServicesAction(): Promise<{ success: boolean; data?: any[]; error?: string }> {
  const endpoint = `/api/v1/security-service`;
  const apiUrl = `${process.env.NEXT_PUBLIC_API_URL || ""}${endpoint}`;
  console.log("[fetchSecurityServicesAction] API URL:", apiUrl);
  try {
    const data = await apiFetch<{ success: boolean; data: any[] }>(endpoint);
    console.log("[fetchSecurityServicesAction] Response data:", data);
    return { success: true, data: data.data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    console.error("[fetchSecurityServicesAction] Error fetching security services:", message);
    return { success: false, error: message };
  }
}

export async function createShiftAction(payload: {
  invoice_id: string;
  service_id: string;
  schedule: {
    start_date: string;
    end_date: string;
    total_hr: number;
  }[];
  is_travel_guard?: boolean;
}): Promise<{ success: boolean; error?: string }> {
  try {
    await apiFetch(`/api/v1/shift/create`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("Shift created successfully", payload);
    return { success: true };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}
export async function fetchLocationAction(
  country?: string,
  state?: string,
  status?: string,
  personnel_profile_id?: string
): Promise<{ success: boolean; data?: { countries: string[], states: string[], cities: string[] }; error?: string }> {
  try {
    let url = `/api/v1/guard/location`;
    const params = new URLSearchParams();
    if (status) params.append("status", status);
    if (country && country !== "All Country") params.append("country", country);
    if (state && state !== "All State") params.append("state", state);
    if (personnel_profile_id) params.append("personnel_profile_id", personnel_profile_id);
    const qs = params.toString();
    if (qs) url += `?${qs}`;

    const data = await apiFetch<{ success: boolean; data: { countries: string[], states: string[], cities: string[] } }>(url);
    return { success: true, data: data.data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchGuardsAction(params: {
  page?: number | null;
  search?: string;
  status?: string;
  city?: string;
  state?: string;
  country?: string;
  armed?: string;
  unarmed?: string;
  invoice_id?: string;
  radius_miles?: string | number;
}): Promise<FetchResponse<any>> {
  const {
    page = 1,
    search = "",
    status = "",
    city = "",
    state = "",
    country = "",
    armed = "",
    unarmed = "",
    invoice_id = "",
    radius_miles = ""
  } = params;
  const query = new URLSearchParams();
  if (page !== null) {
    query.append("page", page.toString());
  }
  if (search) query.append("search", search);
  if (status) query.append("status", status);
  if (city && city !== "All City") query.append("city", city);
  if (state && state !== "All State") query.append("state", state);
  if (country && country !== "All Country") query.append("country", country);
  if (armed) query.append("armed", armed);
  if (unarmed) query.append("unarmed", unarmed);
  if (invoice_id) query.append("invoice_id", invoice_id);
  if (radius_miles) query.append("radius_miles", radius_miles.toString());

  try {
    const data = await apiFetch<BaseApiResponse<any>>(
      `/api/v1/guard/list?${query.toString()}`
    );
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchGuardsNewAction(params: {
  location_type?: string;
  location?: string;
  cities?: string[] | string;
  states?: string[] | string;
  country?: string[] | string;
  radius?: number | string;
  search?: string;
  service?: string;
  guard_level?: number | string;
  account_status?: string;
  page?: number | null;
  personnel_profile_id?: string;
} = {}): Promise<FetchResponse<any>> {
  const query = new URLSearchParams();
  query.append("status", params.account_status || "active");
  query.append("account_status", params.account_status || "active");
  if (params.page !== undefined && params.page !== null) query.append("page", params.page.toString());
  if (params.personnel_profile_id) query.append("personnel_profile_id", params.personnel_profile_id);
  if (params.location_type) query.append("location_type", params.location_type);
  if (params.location) query.append("location", params.location);
  if (params.radius !== undefined && params.radius !== null && params.radius !== "") query.append("radius", params.radius.toString());
  if (params.search) query.append("search", params.search);
  if (params.service) query.append("service", params.service);
  if (params.guard_level !== undefined && params.guard_level !== null && params.guard_level !== "") query.append("guard_level", params.guard_level.toString());
  if (params.cities) {
    if (Array.isArray(params.cities)) params.cities.forEach(c => c && query.append("cities", c));
    else query.append("cities", params.cities);
  }
  if (params.states) {
    if (Array.isArray(params.states)) params.states.forEach(s => s && query.append("states", s));
    else query.append("states", params.states);
  }
  if (params.country) {
    if (Array.isArray(params.country)) params.country.forEach(c => c && query.append("country", c));
    else query.append("country", params.country);
  }

  try {
    const data = await apiFetch<any>(
      `/api/v1/guard/list/new?${query.toString()}`
    );
    const guardsList = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
    const totalCount = data?.total !== undefined && data?.total !== null ? data.total : guardsList.length;
    const pagination = {
      page: data?.page || 1,
      limit: data?.page_size || guardsList.length || 10,
      total: totalCount,
      total_pages: data?.page_size ? Math.ceil(totalCount / data.page_size) : 1
    };
    return { success: true, data: guardsList, pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function assignGuardsAction(payload: {
  invoice_id: string;
  assignments: {
    guard_id: string;
    shift_ids: string[];
    per_hour_rate?: number | null;
    qc_flat_rate?: number | null;
    travel_fee?: number | null;
    personnel_profile_id?: string | null;
  }[];
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const sanitizedAssignments = payload.assignments.map(a => {
      const item: any = {
        guard_id: a.guard_id,
        personnel_profile_id: a.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
        shift_ids: a.shift_ids,
      };
      if (typeof a.per_hour_rate === "number" && !isNaN(a.per_hour_rate) && a.per_hour_rate > 0) {
        item.per_hour_rate = a.per_hour_rate;
      }
      if (typeof a.qc_flat_rate === "number" && !isNaN(a.qc_flat_rate) && a.qc_flat_rate > 0) {
        item.qc_flat_rate = a.qc_flat_rate;
      }
      return item;
    });
    const body = {
      invoice_id: payload.invoice_id,
      assignments: sanitizedAssignments,
    };
    console.log("[API Request] POST /api/v1/shift/assign-lead-guard Payload:", JSON.stringify(body, null, 2));
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-lead-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/assign-lead-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/assign-lead-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function assignStandbyGuardsAction(payload: {
  invoice_id: string;
  assignments: {
    guard_id: string;
    shift_ids: string[];
    per_hour_rate?: number | null;
    qc_flat_rate?: number | null;
    travel_fee?: number | null;
    personnel_profile_id?: string | null;
  }[];
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const sanitizedAssignments = payload.assignments.map(a => {
      const item: any = {
        guard_id: a.guard_id,
        personnel_profile_id: a.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
        shift_ids: a.shift_ids,
      };
      if (typeof a.per_hour_rate === "number" && !isNaN(a.per_hour_rate) && a.per_hour_rate > 0) {
        item.per_hour_rate = a.per_hour_rate;
      }
      if (typeof a.qc_flat_rate === "number" && !isNaN(a.qc_flat_rate) && a.qc_flat_rate > 0) {
        item.qc_flat_rate = a.qc_flat_rate;
      }
      return item;
    });
    const body = {
      invoice_id: payload.invoice_id,
      assignments: sanitizedAssignments,
    };
    console.log("[API Request] POST /api/v1/shift/assign-standby-guard Payload:", JSON.stringify(body, null, 2));
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-standby-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/assign-standby-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/assign-standby-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function verifyGuardAssignmentAction(payload: {
  invoice_id: string;
  assignments: {
    guard_id: string;
    shift_ids: string[];
    personnel_profile_id?: string | null;
  }[];
}): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const sanitizedAssignments = payload.assignments.map(a => ({
      guard_id: a.guard_id,
      shift_ids: a.shift_ids,
      personnel_profile_id: a.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
    }));
    const body = {
      invoice_id: payload.invoice_id,
      assignments: sanitizedAssignments,
    };
    console.log("[API Request] POST /api/v1/shift/verify-guard-assignment Payload:", JSON.stringify(body, null, 2));
    const res = await apiFetch<{ success: boolean; data?: any; message?: string }>(
      `/api/v1/shift/verify-guard-assignment`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/verify-guard-assignment Response:", res);
    if (res.success === false && res.data) {
      return { success: false, data: res.data, error: res.message };
    }
    return { success: res.success !== false, data: res.data, error: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/verify-guard-assignment Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    if (error.data) {
      return { success: false, data: error.data, error: message };
    }
    return { success: false, error: message };
  }
}

export async function assignGuardToShiftAction(payload: {
  invoice_id: string;
  guard_id: string;
  shift_id: string;
  per_hour_rate?: number;
  per_shift_rate?: number;
  travel_fee?: number;
  qc_flat_rate?: number;
  guard_role?: "lead_guard" | "standby_guard" | "both";
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const body: any = {
      invoice_id: payload.invoice_id,
      assignments: [
        {
          guard_id: payload.guard_id,
          shift_ids: [payload.shift_id],
          ...(payload.guard_role ? { guard_role: payload.guard_role } : {})
        },
      ],
    };
    if (payload.per_hour_rate) {
      body.per_hour_rate = payload.per_hour_rate;
      body.assignments[0].per_hour_rate = payload.per_hour_rate;
    }
    if (payload.per_shift_rate) {
      body.per_shift_rate = payload.per_shift_rate;
      body.assignments[0].per_shift_rate = payload.per_shift_rate;
    }
    if (payload.travel_fee) {
      body.assignments[0].travel_fee = payload.travel_fee;
    }
    if (payload.qc_flat_rate) {
      body.assignments[0].qc_flat_rate = payload.qc_flat_rate;
    }
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    return { success: true, message: res.message };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function assignLeadGuardAction(payload: {
  invoice_id: string;
  guard_id: string;
  shift_id: string;
  per_hour_rate?: number;
  qc_flat_rate?: number;
  travel_fee?: number;
  personnel_profile_id?: string | null;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const assignmentItem: any = {
      guard_id: payload.guard_id,
      personnel_profile_id: payload.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
      shift_ids: [payload.shift_id],
    };
    if (typeof payload.per_hour_rate === "number" && !isNaN(payload.per_hour_rate) && payload.per_hour_rate > 0) {
      assignmentItem.per_hour_rate = payload.per_hour_rate;
    }
    if (typeof payload.qc_flat_rate === "number" && !isNaN(payload.qc_flat_rate) && payload.qc_flat_rate > 0) {
      assignmentItem.qc_flat_rate = payload.qc_flat_rate;
    }
    const body = {
      invoice_id: payload.invoice_id,
      assignments: [assignmentItem],
    };
    console.log("[API Request] POST /api/v1/shift/assign-lead-guard Payload:", body);
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-lead-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/assign-lead-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/assign-lead-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function assignStandbyGuardAction(payload: {
  invoice_id: string;
  guard_id: string;
  shift_id: string;
  per_hour_rate?: number;
  qc_flat_rate?: number;
  travel_fee?: number;
  personnel_profile_id?: string | null;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const assignmentItem: any = {
      guard_id: payload.guard_id,
      personnel_profile_id: payload.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
      shift_ids: [payload.shift_id],
    };
    if (typeof payload.per_hour_rate === "number" && !isNaN(payload.per_hour_rate) && payload.per_hour_rate > 0) {
      assignmentItem.per_hour_rate = payload.per_hour_rate;
    }
    if (typeof payload.qc_flat_rate === "number" && !isNaN(payload.qc_flat_rate) && payload.qc_flat_rate > 0) {
      assignmentItem.qc_flat_rate = payload.qc_flat_rate;
    }
    const body = {
      invoice_id: payload.invoice_id,
      assignments: [assignmentItem],
    };
    console.log("[API Request] POST /api/v1/shift/assign-standby-guard Payload:", body);
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-standby-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/assign-standby-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/assign-standby-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function reassignLeadGuardAction(payload: {
  shift_id: string;
  guard_id: string;
  personnel_profile_id?: string | null;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const body = {
      shift_id: payload.shift_id,
      guard_id: payload.guard_id,
      personnel_profile_id: payload.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
    };
    console.log("[API Request] POST /api/v1/shift/reassign-lead-guard Payload:", body);
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/reassign-lead-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/reassign-lead-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/reassign-lead-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function reassignStandbyGuardAction(payload: {
  shift_id: string;
  guard_id: string;
  personnel_profile_id?: string | null;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const body = {
      shift_id: payload.shift_id,
      guard_id: payload.guard_id,
      personnel_profile_id: payload.personnel_profile_id || "afa86a21-72e8-4629-85a7-b1f2052f278e",
    };
    console.log("[API Request] POST /api/v1/shift/reassign-standby-guard Payload:", body);
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/reassign-standby-guard`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    );
    console.log("[API Response] POST /api/v1/shift/reassign-standby-guard Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[API Error] POST /api/v1/shift/reassign-standby-guard Error:", error?.message || error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function reassignGuardToShiftAction(payload: {
  shift_id: string;
  guard_id: string;
  guard_role?: "lead_guard" | "standby_guard" | "both";
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/reassign-guard`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return { success: true, message: res.message };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function unassignGuardAction(shift_offer_id: string, offer_type: "lead_guard" | "standby_guard" = "lead_guard"): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    console.log("unassignGuardAction called with shift_offer_id:", shift_offer_id, "offer_type:", offer_type);
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/assign-guard`,
      {
        method: "DELETE",
        body: JSON.stringify({ shift_offer_id, offer_type }),
      }
    );
    return { success: true, message: res.message };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchShiftCountsAction(): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data: any }>(
      `/api/v1/shift/total/counts`
    );
    return { success: true, data: data.data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function cancelInvoiceServiceAction(payload: {
  invoice_id: string;
  reason: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[Server Action] Starting cancelInvoiceServiceAction for:", payload.invoice_id);
    const result = await apiFetch(`/api/v1/invoice/service/cancelled`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] apiFetch completed successfully:", result);
    revalidatePath(`/invoices/${payload.invoice_id}`);
    return { success: true };
  } catch (error: any) {
    console.error("[Server Action] Cancellation error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function cancelShiftServiceAction(payload: {
  shift_id: string;
  reason: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[Server Action] Starting cancelShiftServiceAction for:", payload.shift_id);
    const result = await apiFetch(`/api/v1/shift/service/cancelled`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] apiFetch completed successfully:", result);
    return { success: true };
  } catch (error: any) {
    console.error("[Server Action] Shift cancellation error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function updateInvoiceDetailsAction(payload: {
  invoice_id: string;
  customer_name?: string;
  invoice_description?: string;
  shift_description?: string;
  shipping_address?: any;
  checkpoint_create_interval?: number;
  break_max_time?: number;
  total_break_limit?: number;
  geofence_radius?: number;
  customer_email?: string;
  customer_recepients?: string[];
}): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[Server Action] Updating invoice details:", payload);
    const result = await apiFetch(`/api/v1/invoice/details`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    revalidatePath(`/invoices/${payload.invoice_id}`);
    return { success: true };
  } catch (error: any) {
    console.error("[Server Action] Update error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}
export async function fetchAvailableGuardsAction(
  invoiceId: string
): Promise<{ success: boolean; data?: any[]; total_guards?: number; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data: any[]; total_guards: number }>(
      `/api/v1/invoice/${invoiceId}/available-guards`
    );
    return { success: true, data: data.data, total_guards: data.total_guards };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function findAvailableGuardsAction(payload: {
  invoice_id: string;
  shift_ids: string[];
  guard_ids: string[];
  location?: string;
  source?: string;
}): Promise<{ success: boolean; message?: string; data?: any; error?: string }> {
  try {
    const res = await apiFetch<{ success: boolean; message?: string; data?: any }>(
      `/api/v1/invoice/find-available-guards`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    return { success: true, message: res.message, data: res.data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchCalendarShiftsAction(
  from_date: string,
  to_date: string
): Promise<{ success: boolean; data?: any[]; count?: number; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; count: number; data: any[] }>(
      `/api/v1/calender/shifts?from_date=${from_date}&to_date=${to_date}`
    );
    console.log("[fetchCalendarShiftsAction] Response from /api/v1/calender/shifts:", data);
    return { success: true, data: data.data, count: data.count };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export interface Comment {
  id: string;
  shift_id: string;
  type: "internal" | "external";
  user_message: string | null;
  attach_file_url: string | null;
  user_role?: string;
  guard_role?: string;
  send_by?: string;
  send_to?: string;
  recipient?: string;
  sent_to?: string;
  created_at: string;
  updated_at: string;
}

export async function fetchCommentsAction(
  shiftId: string
): Promise<{ success: boolean; data?: Comment[]; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data?: Comment[] } | Comment[]>(`/api/v1/shift/comment/${shiftId}`);
    const commentsList = Array.isArray(data) ? data : (data.data || []);
    return { success: true, data: commentsList };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function addCommentAction(payload: {
  shift_id: string;
  type: "internal" | "external";
  user_message: string | null;
  attach_file_url: string | null;
  guard_role?: string | null;
}): Promise<{ success: boolean; data?: unknown; error?: string }> {
  try {
    const data = await apiFetch<unknown>(`/api/v1/shift/comment`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { success: true, data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message };
  }
}

export async function updateShiftDetailsAction(payload: {
  shift_id: string;
  shift_description?: string;
  shipping_address?: any;
  shift_time?: any;
  shift_execution_time?: any;
  checkpoint_create_interval?: number;
  guard_break_max_duration?: number;
  break_max_time?: number;
  guard_break_limit?: number;
  total_break_limit?: number;
  per_hour_rate?: number;
  per_shift_rate?: number;
  travel_fee?: number;
  geofence_radius?: number;
  is_required_attachment?: boolean | null;
}): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[Server Action] updateShiftDetailsAction PATCH Payload to /api/v1/shift/details:", JSON.stringify(payload, null, 2));
    const result = await apiFetch<any>(`/api/v1/shift/details`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] updateShiftDetailsAction PATCH Response from /api/v1/shift/details:", JSON.stringify(result, null, 2));
    return { success: true };
  } catch (error: any) {
    console.error("[Server Action] updateShiftDetailsAction PATCH error for /api/v1/shift/details:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function manualStartShiftAction(payload: {
  shift_id: string;
  reason: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    console.log("[Server Action] manualStartShiftAction POST Payload to /api/v1/shift/manual-shift-start:", payload);
    const result = await apiFetch<any>(`/api/v1/shift/manual-shift-start`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] manualStartShiftAction POST Response:", result);
    return { success: true };
  } catch (error: any) {
    console.error("[Server Action] manualStartShiftAction error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function manualEndShiftAction(payload: {
  shift_id: string;
  end_type: string;
  manual_shift_end_reason: string;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    console.log("[Server Action] manualEndShiftAction POST Payload to /api/v1/shift/manual-shift-end:", payload);
    const result = await apiFetch<any>(`/api/v1/shift/manual-shift-end`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] manualEndShiftAction POST Response:", result);
    return { success: true, message: result?.message || "Shift ended" };
  } catch (error: any) {
    console.error("[Server Action] manualEndShiftAction error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function fetchGuardTrackingAction(guard_id: string, shift_id: string): Promise<SingleFetchResponse<any>> {
  try {
    const data = await apiFetch<any>(`/api/v1/tracking/guard/${guard_id}/shift/${shift_id}`);
    return { success: true, data: data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to fetch guard tracking data" };
  }
}

export async function globalSearchAction(
  search: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data: any[] }>(
      `/api/v1/invoice/global-search?search=${encodeURIComponent(search)}`
    );
    return { success: true, data: data.data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, data: [], error: message };
  }
}

export async function createManualInvoiceAction(payload: {
  customer_id?: string;
  customer_name: string;
  customer_email: string;
  invoice_no: string;
  invoice_description: string;
  invoice_amount: number;
  shipping_address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    address: string;
  };
}): Promise<{ success: boolean; invoice_id?: string; error?: string }> {
  try {
    console.log("[Server Action] createManualInvoiceAction POST Payload to /api/v1/invoice/manual:", JSON.stringify(payload, null, 2));
    const result = await apiFetch<any>(`/api/v1/invoice/manual`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[Server Action] createManualInvoiceAction POST Response:", result);
    const invoice_id = result?.invoice_id || result?.data?.invoice_id || result?.data?.id || result?.id;
    return { success: true, invoice_id };
  } catch (error: any) {
    console.error("[Server Action] createManualInvoiceAction error:", error);
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function verifyInvoiceNumberAction(invoice_no: string): Promise<{ success: boolean; error?: string }> {
  try {
    const result = await apiFetch<any>(`/api/v1/invoice/${invoice_no}/verify`, {
      method: "GET",
    });
    return { success: true };
  } catch (error: any) {
    const message = error.message || "Invoice number already exists or is invalid.";
    return { success: false, error: message };
  }
}

export async function fetchDispatchViewShiftsAction(
  type?: string,
  page: number = 1,
  search: string = "",
): Promise<FetchResponse<any>> {
  const query = new URLSearchParams();
  if (type) query.append("type", type);
  query.append("page", page.toString());
  if (search) query.append("search", search);

  try {
    const data = await apiFetch<BaseApiResponse<any>>(
      `/api/v1/shift/dispatch-view?${query.toString()}`
    );
    return { success: true, data: data.data, pagination: data.pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message };
  }
}

export async function sendShiftReportAction(shiftId: string): Promise<{ success: boolean; error?: string; message?: string }> {
  try {
    const data = await apiFetch<any>(
      `/api/v1/shift/${shiftId}/send-report`,
      { method: "POST" }
    );

    revalidatePath(`/shift/view`);
    revalidatePath(`/invoices/[id]`, 'page');

    return { success: true, message: data.message };
  } catch (error: any) {
    const message = error.message || "Failed to send report";
    return { success: false, error: message };
  }
}

export async function approveShiftAction(payload: {
  shift_id: string;
  guard_rating: number;
  guard_performance_comment: string;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/approved`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    revalidatePath(`/shift/view`);
    revalidatePath(`/invoices/[id]`, 'page');

    return { success: true, message: res.message || "Shift approved successfully." };
  } catch (error: any) {
    const message = error.message || "Failed to approve shift";
    return { success: false, error: message };
  }
}

export async function notApproveShiftAction(payload: {
  shift_id: string;
  comment: string;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/not-approved`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    revalidatePath(`/shift/view`);
    revalidatePath(`/invoices/[id]`, 'page');

    return { success: true, message: res.message || "Shift not approved." };
  } catch (error: any) {
    const message = error.message || "Failed to submit not approved status";
    return { success: false, error: message };
  }
}

export async function shiftExtensionAction(payload: {
  id: string;
  shift_id: string;
  status: string; // "approved" | "rejected"
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await apiFetch<{ success: boolean; message?: string }>(
      `/api/v1/shift/extension-action`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
    revalidatePath(`/shift/view`);
    revalidatePath(`/invoices/[id]`, 'page');

    return { success: true, message: res.message || "Shift extension action successful." };
  } catch (error: any) {
    const message = error.message || "Failed to submit shift extension action";
    return { success: false, error: message };
  }
}

export async function generateInvoiceUploadUrlAction(
  invoiceId: string,
  fileName: string,
  fileType: string
): Promise<{ success: boolean; data?: { signed_url: string; file_path: string }; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data: { signed_url: string; file_path: string } }>(
      `/api/v1/invoice/generate-upload-url`,
      {
        method: "POST",
        body: JSON.stringify({
          invoice_id: invoiceId,
          file_name: fileName,
          file_type: fileType,
        }),
      }
    );
    return { success: true, data: data.data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate upload URL";
    return { success: false, error: message };
  }
}

export async function uploadInvoiceAttachmentAction(payload: {
  invoice_id: string;
  attachment_url: string;
  file_name: string;
}): Promise<{ success: boolean; error?: string; message?: string }> {
  console.log("[uploadInvoiceAttachmentAction] POST /api/v1/invoice/attachment Payload:", payload);
  try {
    const res = await apiFetch<{ success: boolean; message?: string }>(`/api/v1/invoice/attachment`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    console.log("[uploadInvoiceAttachmentAction] API Response:", res);
    return { success: true, message: res.message };
  } catch (error: any) {
    console.error("[uploadInvoiceAttachmentAction] API Error:", error?.message || error);
    const message = error.message || "Failed to upload attachment";
    return { success: false, error: message };
  }
}

export async function fetchInvoiceAttachmentsAction(
  invoiceId: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const data = await apiFetch<{ success: boolean; data: any[] }>(
      `/api/v1/invoice/${invoiceId}/attachments`,
      {
        method: "GET",
      }
    );
    return { success: true, data: data.data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch attachments";
    return { success: false, error: message };
  }
}

export async function deleteInvoiceAttachmentAction(
  attachmentId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await apiFetch(`/api/v1/invoice/attachment/${attachmentId}`, {
      method: "DELETE",
    });
    return { success: true };
  } catch (error: any) {
    const message = error.message || "Failed to delete attachment";
    return { success: false, error: message };
  }
}

export async function fetchGuardSummaryAction(guard_id: string): Promise<{
  success: boolean;
  data?: {
    complete_shifts: number;
    scheduled_shifts: number;
    active_shifts: number;
  };
  error?: string;
}> {
  if (!guard_id) {
    return { success: false, error: "Guard ID is required" };
  }
  try {
    const data = await apiFetch<any>(`/api/v1/guard/${guard_id}/summary`);
    return { success: true, data: data?.data || data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch guard summary";
    return { success: false, error: message };
  }
}

export async function fetchGuardReviewsSummaryAction(params?: {
  guard_id?: string;
  filter_type?: string;
  page?: number;
  page_size?: number;
}): Promise<{
  success: boolean;
  data?: {
    overall_rating: number;
    total_reviews: number;
    rating_counts: {
      [key: string]: number;
    };
    customer_reviews_count: number;
    fastguard_reviews_count: number;
  };
  error?: string;
}> {
  const query = new URLSearchParams();
  query.append("filter_type", params?.filter_type || "summary");
  if (params?.page) query.append("page", params.page.toString());
  if (params?.page_size) query.append("page_size", params.page_size.toString());
  if (params?.guard_id) query.append("guard_id", params.guard_id);

  try {
    const data = await apiFetch<any>(`/api/v1/guard/review?${query.toString()}`);
    return { success: true, data: data?.data || data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch guard reviews summary";
    return { success: false, error: message };
  }
}



export async function logDashboardApiUrlAction(view: string, endpoints: string[]) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
  console.log(`[Dashboard API URLs] view=${view}`);
  for (const ep of endpoints) {
    console.log(`  -> ${baseUrl}${ep}`);
  }
}
