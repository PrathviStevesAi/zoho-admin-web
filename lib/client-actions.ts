import { clientApiFetch } from "@/lib/client-api";
import { FetchResponse, BaseApiResponse, InvoiceData, Record, SingleFetchResponse } from "@/types/dashboard.types";
import { toFullCountryName } from "@/lib/utils";

export async function clientFetchInvoicesAction(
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
    const data = await clientApiFetch<BaseApiResponse<InvoiceData>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchPreShiftCheckInAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchInProgressShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchFinishedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchPlannedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchArrivalShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchCreatedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchAcceptedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchCancelledShiftAction(
  page: number,
  search: string = "",
  date_from: string = "",
  date_to: string = "",
): Promise<FetchResponse<Record>> {
  const query = encodeURIComponent(search);
  let url = `/api/v1/shift/list?status=shift_cancelled&search=${query}`;

  if (!date_from && !date_to) {
    url += `&page=${page}`;
  }
  if (date_from) url += `&date_from=${date_from}`;
  if (date_to) url += `&date_to=${date_to}`;

  try {
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchRefusedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchAbandonShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchApprovedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchNotApprovedShiftAction(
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
    const data = await clientApiFetch<BaseApiResponse<Record>>(url);
    return { success: true, data: data?.data || data, pagination: data.pagination };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchInvoiceDetailsAction(
  id: string,
): Promise<SingleFetchResponse<InvoiceData>> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: InvoiceData }>(
      `/api/v1/invoice/${id}`,
    );
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchInvoiceShiftsAction(
  invoiceId: string,
  view: string = "schedule"
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  const url = `/api/v1/invoice/${invoiceId}/shifts?view=${view}`;
  console.log("Fetching invoice shifts from:", url);
  try {
    const data = await clientApiFetch<{ success: boolean; data: any[] }>(url, { cache: "no-store" });
    console.log("Invoice shifts response data:", data);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    console.error("Error fetching invoice shifts:", error?.message || String(error));
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchShiftDetailsAction(
  shiftId: string,
  notificationId?: string,
): Promise<SingleFetchResponse<any>> {
  try {
    const endpoint = notificationId
      ? `/api/v1/shift/${shiftId}?notification_id=${notificationId}`
      : `/api/v1/shift/${shiftId}`;
    const fullUrl = `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`;
    console.log(`[API Call] GET ${endpoint} Request URL:`, fullUrl);

    const data = await clientApiFetch<{ success: boolean; data: any }>(endpoint);
    console.log(`[API Call] GET ${endpoint} Response:`, data);

    if (data.success && data.data && !data.data.invoice_id && data.data.invoice_no) {
      try {
        console.log(`fetchShiftDetailsAction: Looking up invoice ID for ${data.data.invoice_no}`);
        const searchRes = await clientApiFetch<{ success: boolean; data: any[] }>(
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
      } catch (searchErr: any) {
        console.error("fetchShiftDetailsAction: Failed to fetch matching invoice details during lookup:", searchErr?.message || String(searchErr));
      }
    }

    return { success: true, data: data?.data || data };
  } catch (error: any) {
    console.error("fetchShiftDetailsAction: Error:", error?.message || String(error));
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchSecurityServicesAction(): Promise<{ success: boolean; data?: any[]; error?: string }> {
  const endpoint = `/api/v1/security-service`;
  const apiUrl = `${process.env.NEXT_PUBLIC_API_URL || ""}${endpoint}`;
  console.log("[fetchSecurityServicesAction] API URL:", apiUrl);
  try {
    const data = await clientApiFetch<{ success: boolean; data: any[] }>(endpoint);
    console.log("[fetchSecurityServicesAction] Response data:", data);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    console.error("[fetchSecurityServicesAction] Error fetching security services:", message);
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchLocationAction(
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

    const data = await clientApiFetch<{ success: boolean; data: { countries: string[], states: string[], cities: string[] } }>(url);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchGuardsAction(params: {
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
  level?: string;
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
    radius_miles = "",
    level = ""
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
  if (level) query.append("level", level);

  try {
    const data = await clientApiFetch<any>(
      `/api/v1/guard/list?${query.toString()}`
    );
    const pagination = {
      page: data.page || 1,
      limit: data.page_size || 10,
      total: data.total || 0,
      total_pages: Math.ceil((data.total || 0) / (data.page_size || 10))
    };
    return { success: true, data: data?.data || data, pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export interface FetchGuardsByLocationParams {
  location_type?: "geographic_area" | "cities" | "states" | "country" | string;
  location?: string;
  cities?: string[] | string;
  city?: string;
  states?: string[] | string;
  state?: string;
  country?: string[] | string;
  radius?: number | string;
  search?: string;
  service?: "all" | "both" | "armed" | "unarmed" | string;
  guard_level?: number | string;
  account_status?: string;
  status?: string;
  page?: number | null;
  personnel_profile_id?: string;
  is_app_download?: boolean | string | null;
}

export async function clientFetchGuardsNewAction(params: FetchGuardsByLocationParams = {}): Promise<FetchResponse<any>> {
  const query = new URLSearchParams();

  const accountStatus = params.account_status
    ? params.account_status.toLowerCase()
    : "active";
  query.append("account_status", accountStatus);

  if (params.page !== null) {
    const page = params.page !== undefined ? params.page : 1;
    query.append("page", page.toString());
  }

  if (params.status) {
    query.append("status", params.status);
  }

  if (params.personnel_profile_id) {
    query.append("personnel_profile_id", params.personnel_profile_id);
  }

  if (
    params.is_app_download !== undefined &&
    params.is_app_download !== null &&
    params.is_app_download !== "all" &&
    params.is_app_download !== ""
  ) {
    query.append("is_app_download", String(params.is_app_download));
  }

  if (params.location_type) {
    query.append("location_type", params.location_type);
  }

  if (params.location) {
    query.append("location", params.location);
  }

  if (params.radius !== undefined && params.radius !== null && params.radius !== "") {
    query.append("radius", params.radius.toString());
  }

  if (params.search && params.search.trim()) {
    query.append("search", params.search.trim());
  }

  if (params.service && params.service.toLowerCase() !== "all") {
    query.append("service", params.service.toLowerCase());
  }

  if (params.guard_level !== undefined && params.guard_level !== null && params.guard_level !== "" && String(params.guard_level).toLowerCase() !== "all") {
    query.append("guard_level", params.guard_level.toString());
  }

  const citiesParam = params.cities ?? params.city;
  if (citiesParam && citiesParam !== "All City") {
    if (Array.isArray(citiesParam)) {
      citiesParam.forEach(c => c && c !== "All City" && query.append("cities", c));
    } else {
      query.append("cities", citiesParam);
    }
  }

  const statesParam = params.states ?? params.state;
  if (statesParam && statesParam !== "All State") {
    if (Array.isArray(statesParam)) {
      statesParam.forEach(s => s && s !== "All State" && query.append("states", s));
    } else {
      query.append("states", statesParam);
    }
  }

  const countryParam = params.country;
  if (countryParam && countryParam !== "All Country") {
    if (Array.isArray(countryParam)) {
      countryParam.forEach(c => c && c !== "All Country" && query.append("country", c));
    } else {
      query.append("country", countryParam);
    }
  }

  try {
    const data = await clientApiFetch<any>(
      `/api/v1/guard/list/new?${query.toString()}`
    );
    const guardsList = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
    const totalCount = data?.total !== undefined && data?.total !== null ? data.total : guardsList.length;
    const limit = data?.page_size || 10;
    const pagination = {
      page: data?.page || (params.page !== null && params.page !== undefined ? params.page : 1),
      limit: limit,
      total: totalCount,
      total_pages: Math.ceil(totalCount / limit) || 1
    };
    return { success: true, data: guardsList, pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchCustomersAction(params: {
  page?: number | null;
  search?: string;
}): Promise<FetchResponse<any>> {
  const { page = 1, search = "" } = params;
  const query = new URLSearchParams();
  if (page !== null) query.append("page", page.toString());
  if (search) query.append("search", search);

  try {
    const response = await clientApiFetch<any>(
      `/api/v1/customer/list?${query.toString()}`
    );

    const pagination = {
      page: response.page || 1,
      limit: response.page_size || 10,
      total: response.total || 0,
      total_pages: Math.ceil((response.total || 0) / (response.page_size || 10))
    };

    return { success: true, data: response.data || response, pagination };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchShiftCountsAction(): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: any }>(
      `/api/v1/shift/total/counts`
    );
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchAvailableGuardsAction(
  invoiceId: string
): Promise<{ success: boolean; data?: any[]; total_guards?: number; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: any[]; total_guards: number }>(
      `/api/v1/invoice/${invoiceId}/available-guards`,
      { cache: "no-store" }
    );
    return { success: true, data: data?.data || data, total_guards: data.total_guards };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchAvailableGuardsShiftsAction(
  invoiceId: string
): Promise<{ success: boolean; data?: any[]; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: any[] }>(
      `/api/v1/invoice/${invoiceId}/available-guards/shifts`,
      { cache: "no-store" }
    );
    const shiftsData = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
    return { success: true, data: shiftsData };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    console.error("[fetchAvailableGuardsShiftsAction] Error:", message);
    return { success: false, error: message || "Unknown Error" };
  }
}

export interface AvailableGuardItem {
  notification_id: string;
  guard_id: string;
  guard_name: string;
  email: string;
  created_at: string;
  shifts_data: { [key: string]: string };
}

export interface AvailableGuardsMatrixResponse {
  success: boolean;
  shift_nos?: string[];
  total_guards?: number;
  total_pages?: number;
  current_page?: number;
  data?: AvailableGuardItem[];
  error?: string;
}

export async function clientFetchAvailableGuardsMatrixAction(
  invoiceId: string,
  shiftNos: string[] = [],
  availabilityType: string = "all",
  page: number = 1
): Promise<AvailableGuardsMatrixResponse> {
  try {
    const params = new URLSearchParams();
    if (shiftNos.length > 0) {
      shiftNos.forEach((no) => {
        const clean = String(no).replace(/^#/, "").trim();
        if (clean) params.append("shift_no", clean);
      });
    }
    if (availabilityType) {
      params.append("availability_type", availabilityType);
    }
    if (page) {
      params.append("page", page.toString());
    }

    const queryString = params.toString() ? `?${params.toString()}` : "";
    const data = await clientApiFetch<any>(
      `/api/v1/invoice/${invoiceId}/available-guards${queryString}`,
      { cache: "no-store" }
    );

    const guardsList = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
    return {
      success: true,
      shift_nos: Array.isArray(data?.shift_nos) ? data.shift_nos : [],
      total_guards: data?.total_guards ?? guardsList.length,
      total_pages: data?.total_pages ?? 1,
      current_page: data?.current_page ?? page,
      data: guardsList,
    };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    console.error("[clientFetchAvailableGuardsMatrixAction] Error:", message);
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchCalendarShiftsAction(
  from_date: string,
  to_date: string
): Promise<{ success: boolean; data?: any[]; count?: number; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; count: number; data: any[] }>(
      `/api/v1/calender/shifts?from_date=${from_date}&to_date=${to_date}`
    );
    console.log("[fetchCalendarShiftsAction] Response from /api/v1/calender/shifts:", data);
    return { success: true, data: data?.data || data, count: data.count };
  } catch (error: any) {
    const message = error.message || "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export interface Comment {
  id: string;
  shift_id: string;
  type: "internal" | "external";
  user_message: string | null;
  attach_file_url: string | null;
  user_role?: string;
  created_at: string;
  updated_at: string;
}


export async function clientFetchCommentsAction(
  shiftId: string,
  guard?: string
): Promise<{ success: boolean; data?: Comment[]; error?: string }> {
  try {
    const query = new URLSearchParams({ channel: "admin_guard" });
    if (guard) {
      query.append("guard", guard);
    }
    const data = await clientApiFetch<{ success: boolean; data?: Comment[] } | Comment[]>(`/api/v1/shift/comment/${shiftId}/new?${query.toString()}`);
    const commentsList = Array.isArray(data) ? data : (data.data || []);
    return { success: true, data: commentsList };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}


export async function clientFetchGuardTrackingAction(guard_id: string, shift_id: string): Promise<SingleFetchResponse<any>> {
  try {
    const data = await clientApiFetch<any>(`/api/v1/tracking/guard/${guard_id}/shift/${shift_id}`);
    return { success: true, data: data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to fetch guard tracking data" };
  }
}

export async function clientFetchCustomerByIdAction(id: string, customer_id?: string | null): Promise<SingleFetchResponse<any>> {
  try {
    const pathId = customer_id || id;
    const url = customer_id ? `/api/v1/customer/${pathId}?customer_id=${customer_id}` : `/api/v1/customer/${id}`;
    const data = await clientApiFetch<any>(url);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to fetch customer details" };
  }
}

export async function updateCustomerAction(id: string, payload: any, customer_id?: string | null): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    if (payload?.billing_address?.country) {
      payload.billing_address.country = toFullCountryName(payload.billing_address.country) || "United States";
    }
    if (payload?.service_address?.country) {
      payload.service_address.country = toFullCountryName(payload.service_address.country) || "United States";
    }
    const pathId = customer_id || id;
    const url = customer_id ? `/api/v1/customer/${pathId}?customer_id=${customer_id}` : `/api/v1/customer/${id}`;
    const data = await clientApiFetch<any>(url, {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to update customer" };
  }
}

export async function clientFetchStandbyGuardsAction(shift_id: string): Promise<SingleFetchResponse<any>> {
  try {
    const data = await clientApiFetch<any>(`/api/v1/shift/${shift_id}/standby-guards`);
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to fetch standby guards" };
  }
}

export async function clientFindStandbyGuardsAction(payload: {
  shift_id: string;
  guard_ids: string[];
  start_time: string;
  end_time: string;
  hourly_rate: number;
  total_hours: number;
}) {
  try {
    const data = await clientApiFetch<any>("/api/v1/shift/find-standby-guards", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to find standby guards" };
  }
}

export async function clientAssignStandbyGuardAction(payload: {
  shift_id: string;
  standby_id: string;
}) {
  try {
    const data = await clientApiFetch<any>("/api/v1/shift/assign-standby-guard", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to assign standby guard" };
  }
}

export async function clientDeleteStandbyRequestAction(standby_id: string) {
  try {
    const data = await clientApiFetch<any>(`/api/v1/shift/standby-request/${standby_id}`, {
      method: "DELETE",
    });
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete standby request" };
  }
}

export async function clientFetchOperationDashboardAction(): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: any }>(
      `/api/v1/dashboard/operation-dashboard`
    );
    return { success: true, data: data?.data || data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientFetchDispatchDashboardAction(): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const data = await clientApiFetch<{ success: boolean; data: any }>(
      `/api/v1/dashboard/dispatch-dashboard`
    );
    return { success: true, data: data?.data || data };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Something went wrong";
    return { success: false, error: message || "Unknown Error" };
  }
}

export async function clientResendGuardPasswordAction(guard_id: string): Promise<{ success: boolean; data?: any; message?: string; error?: string }> {
  try {
    const data = await clientApiFetch<any>("/api/v1/guard/resend-password", {
      method: "POST",
      body: JSON.stringify({ guard_id }),
    });
    return { success: true, data: data?.data || data, message: data?.message };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to resend password" };
  }
}

export async function clientResendCustomerPasswordAction(customer_id: string): Promise<{ success: boolean; data?: any; message?: string; error?: string }> {
  try {
    const data = await clientApiFetch<any>("/api/v1/customer/resend-password", {
      method: "POST",
      body: JSON.stringify({ customer_id }),
    });
    return { success: true, data: data?.data || data, message: data?.message };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to resend password" };
  }
}

export async function clientDeleteCustomerAction(customer_id: string): Promise<{ success: boolean; data?: any; message?: string; error?: string }> {
  try {
    const data = await clientApiFetch<any>(`/api/v1/customer/${customer_id}`, {
      method: "DELETE",
    });
    return { success: true, data: data?.data || data, message: data?.message };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete customer" };
  }
}

export async function clientFetchGuardSummaryAction(guard_id: string): Promise<{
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
    const data = await clientApiFetch<any>(`/api/v1/guard/${guard_id}/summary`);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to fetch guard summary" };
  }
}

export async function clientFetchGuardReviewsSummaryAction(params?: {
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
    const data = await clientApiFetch<any>(`/api/v1/guard/review?${query.toString()}`);
    return { success: true, data: data?.data || data };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to fetch guard reviews summary" };
  }
}

export type GuardReviewItem = {
  id?: string;
  shift_id?: string;
  review_type: "customer" | "fastguard" | string;
  rating: number;
  review_text: string;
  date: string;
  shift_no?: number | string;
  customer_name?: string;
  local_start_time?: string;
  local_end_time?: string;
  reviewed_by?: string;
};

export async function clientFetchGuardReviewsAction(params: {
  guard_id?: string;
  filter_type?: string;
  page?: number;
  page_size?: number;
}): Promise<{
  success: boolean;
  page?: number;
  page_size?: number;
  total?: number;
  total_pages?: number;
  data?: GuardReviewItem[];
  error?: string;
}> {
  const query = new URLSearchParams();
  query.append("filter_type", params.filter_type || "all");
  query.append("page", (params.page || 1).toString());
  query.append("page_size", (params.page_size || 10).toString());
  if (params.guard_id) query.append("guard_id", params.guard_id);

  try {
    const data = await clientApiFetch<any>(`/api/v1/guard/review?${query.toString()}`);
    const pageSize = data.page_size || params.page_size || 10;
    const total = data.total || 0;
    return {
      success: true,
      data: Array.isArray(data.data) ? data.data : [],
      page: data.page || params.page || 1,
      page_size: pageSize,
      total: total,
      total_pages: Math.ceil(total / pageSize) || 1,
    };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to fetch guard reviews" };
  }
}

export type GuardShiftRecord = {
  shift_id?: string;
  id?: string;
  shift_no: number;
  start_time: string;
  end_time: string;
  invoice_no: string;
  company_name: string;
  status: string;
  role: string;
  shift_location: string;
};

export async function clientFetchGuardShiftsAction(params: {
  guard_id: string;
  type?: "complete_shifts" | "scheduled_shifts" | "active_shifts" | string;
  page?: number;
  page_size?: number;
}): Promise<{
  success: boolean;
  page?: number;
  page_size?: number;
  total?: number;
  total_pages?: number;
  data?: GuardShiftRecord[];
  error?: string;
}> {
  if (!params.guard_id) {
    return { success: false, error: "Guard ID is required" };
  }
  const query = new URLSearchParams();
  if (params.type) query.append("type", params.type);
  query.append("page", (params.page || 1).toString());
  query.append("page_size", (params.page_size || 20).toString());

  try {
    const data = await clientApiFetch<any>(
      `/api/v1/guard/${params.guard_id}/summary?${query.toString()}`
    );
    const pageSize = data.page_size || params.page_size || 20;
    const total = data.total || 0;
    return {
      success: true,
      data: Array.isArray(data.data) ? data.data : [],
      page: data.page || params.page || 1,
      page_size: pageSize,
      total: total,
      total_pages: Math.ceil(total / pageSize) || 1,
    };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to fetch guard shifts" };
  }
}

export type ShiftReportItem = {
  shift_id: string;
  id?: string;
  shift_no: number | string;
  assigned_guard_name?: string;
  guard_name?: string;
  invoice_no: string;
  company_name?: string;
  company?: string;
  shift_location?: string;
  location?: string;
  start_time: string;
  end_time: string;
  shift_start?: string;
  shift_end?: string;
  duration?: number;
  clock_in?: string;
  clock_out?: string;
  actual_hours?: number;
  status?: string;
};

export async function clientFetchShiftReportsAction(params: {
  start_date?: string;
  end_date?: string;
  search?: string;
  invoice_no?: string;
}): Promise<{
  success: boolean;
  total_shifts?: number;
  total_scheduled_hours?: number;
  total_actual_hours?: number;
  variance?: number;
  variance_percentage?: number;
  total?: number;
  data?: ShiftReportItem[];
  error?: string;
}> {
  const query = new URLSearchParams();
  if (params.start_date) query.append("start_date", params.start_date);
  if (params.end_date) query.append("end_date", params.end_date);

  const combinedSearch = [params.search, params.invoice_no]
    .filter(Boolean)
    .map((s) => s!.trim())
    .filter(Boolean)
    .join(" ");

  if (combinedSearch) {
    query.append("search", combinedSearch);
  }

  try {
    const data = await clientApiFetch<any>(
      `/api/v1/shift/reports?${query.toString()}`
    );
    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
    return {
      success: true,
      total_shifts: data?.total_shifts ?? list.length,
      total_scheduled_hours: data?.total_scheduled_hours ?? 0,
      total_actual_hours: data?.total_actual_hours ?? 0,
      variance: data?.variance ?? 0,
      variance_percentage: data?.variance_percentage ?? 0,
      total: data?.total_shifts ?? list.length,
      data: list,
    };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to fetch shift reports" };
  }
}

export interface PersonnelProfileItem {
  id: string;
  name: string;
  email?: string;
  [key: string]: any;
}

export interface PersonnelProfilesResponseData {
  fastguard: PersonnelProfileItem[];
  agency: PersonnelProfileItem[];
  agent: PersonnelProfileItem[];
}

export interface SelectedPersonnelProfile {
  category: "fastguard" | "agency" | "agent";
  categoryLabel: string;
  id: string;
  name: string;
  email?: string;
}

export async function clientFetchPersonnelProfilesAction(
  profileType?: "fastguard" | "agency" | "agent"
): Promise<{ success: boolean; data?: PersonnelProfilesResponseData; error?: string }> {
  try {
    const endpoint = profileType
      ? `/api/v1/personnel/profile/list?profile_type=${profileType}`
      : `/api/v1/personnel/profile/list`;
    const res = await clientApiFetch<any>(endpoint);
    const payload = res?.data?.data || res?.data || res || {};

    let fastguardList: any[] = [];
    let agencyList: any[] = [];
    let agentList: any[] = [];

    if (Array.isArray(payload)) {
      if (profileType === "fastguard") fastguardList = payload;
      else if (profileType === "agency") agencyList = payload;
      else if (profileType === "agent") agentList = payload;
      else {
        fastguardList = payload.filter((x: any) => x.type === "fastguard");
        agencyList = payload.filter((x: any) => x.type === "agency");
        agentList = payload.filter((x: any) => x.type === "agent");
      }
    } else {
      fastguardList = payload.fastguard || [];
      agencyList = payload.agency || [];
      agentList = payload.agent || [];
    }

    const normalizeList = (list: any[]): PersonnelProfileItem[] => {
      if (!Array.isArray(list)) return [];
      return list.map((item) => ({
        ...item,
        id: String(item.id || item.user_id || item.profile_id || ""),
        name:
          item.name ||
          item.full_name ||
          [item.first_name, item.last_name].filter(Boolean).join(" ") ||
          "Unknown",
        email: item.email || undefined,
        total_guards: typeof item.total_guards === "number" ? item.total_guards : (item.assigned_guards ?? 0),
        phone: item.phone_no || item.phone_number || item.phone || undefined,
        phone_no: item.phone_no || item.phone_number || item.phone || undefined,
      }));
    };

    return {
      success: true,
      data: {
        fastguard: normalizeList(fastguardList),
        agency: normalizeList(agencyList),
        agent: normalizeList(agentList),
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to fetch personnel profiles",
    };
  }
}

export async function clientUpdateGuardProviderAction(
  guardId: string,
  personnelProfileId: string
): Promise<{ success: boolean; message?: string; error?: string; data?: any }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/guard/bank/application/${guardId}`, {
      method: "PATCH",
      body: JSON.stringify({
        personnel_profile_id: personnelProfileId,
      }),
    });
    return {
      success: res?.success !== false,
      message: res?.message || "Provider updated successfully",
      data: res?.data || res,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to update provider",
    };
  }
}

export interface CreatePersonnelProfilePayload {
  profile_type: "agency" | "agent" | "fastguard" | string;
  name: string;
  email: string;
  phone?: string;
  address?: {
    zip?: string;
    city?: string;
    state?: string;
    street?: string;
    country?: string;
  };
  notes?: string;
}

export async function clientCreatePersonnelProfileAction(
  payload: CreatePersonnelProfilePayload
): Promise<{ success: boolean; data?: any; message?: string; error?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return {
      success: res?.success !== false,
      message: res?.message || "Profile created successfully",
      data: res?.data || res,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to create profile",
    };
  }
}

export interface PersonnelProfileDetail {
  id: string;
  profile_type: "agency" | "agent" | "fastguard" | string;
  name: string;
  email: string;
  phone_no?: string;
  phone?: string;
  phone_number?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zip?: string;
    zip_code?: string;
  };
  notes?: string;
  total_guards?: number;
  assigned_guards?: number;
  [key: string]: any;
}

export async function clientFetchPersonnelProfileByIdAction(
  profileId: string,
  type: string = "profile"
): Promise<{ success: boolean; data?: PersonnelProfileDetail; error?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/${profileId}?type=${type}`);
    const rawData = res?.data || res;
    return {
      success: res?.success !== false,
      data: rawData,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to fetch profile details",
    };
  }
}

export interface PersonnelSubdataResponse<T = any> {
  success: boolean;
  page?: number;
  page_size?: number;
  total?: number;
  data?: T[];
  error?: string;
}

export async function clientFetchPersonnelProfileSubdataAction<T = any>(
  profileId: string,
  type: "guards" | "shifts" | "attachments" | string,
  page: number = 1,
  search?: string,
  pageSize: number = 15
): Promise<PersonnelSubdataResponse<T>> {
  try {
    let url = `/api/v1/personnel/profile/${profileId}?type=${type}&page=${page}`;
    if (search && search.trim()) {
      url += `&search=${encodeURIComponent(search.trim())}`;
    }
    const res = await clientApiFetch<any>(url);
    if (!res) {
      return { success: false, error: "Empty response from server" };
    }
    const list = Array.isArray(res.data) ? res.data : Array.isArray(res) ? res : [];
    return {
      success: res.success !== false,
      page: typeof res.page === "number" ? res.page : page,
      page_size: typeof res.page_size === "number" ? res.page_size : (typeof res.limit === "number" ? res.limit : (pageSize || 20)),
      total: typeof res.total === "number" ? res.total : list.length,
      data: list,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || `Failed to fetch ${type}`,
    };
  }
}

export interface UpdatePersonnelProfilePayload {
  name?: string;
  email?: string;
  phone?: string;
  address?: {
    street?: string;
    zip?: string;
    city?: string;
    state?: string;
    country?: string;
  };
  notes?: string;
}

export async function clientUpdatePersonnelProfileByIdAction(
  profileId: string,
  payload: UpdatePersonnelProfilePayload
): Promise<{ success: boolean; data?: any; error?: string; message?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/${profileId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return {
      success: res?.success !== false,
      data: res?.data || res,
      message: res?.message || "Profile updated successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to update profile",
    };
  }
}

export async function clientDeletePersonnelProfileByIdAction(
  profileId: string
): Promise<{ success: boolean; data?: any; error?: string; message?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/${profileId}`, {
      method: "DELETE",
    });
    return {
      success: res?.success !== false,
      data: res?.data || res,
      message: res?.message || "Profile deleted successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to delete profile",
    };
  }
}

export interface AddGuardsToPersonnelProfilePayload {
  personnel_profile_id: string;
  guard_ids: string[];
}

export async function clientAddGuardsToPersonnelProfileAction(
  payload: AddGuardsToPersonnelProfilePayload
): Promise<{ success: boolean; data?: any; error?: string; message?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/guards`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return {
      success: res?.success !== false,
      data: res?.data || res,
      message: res?.message || "Guards added successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to add guards to profile",
    };
  }
}

export interface GeneratePersonnelMediaUploadUrlPayload {
  file_name: string;
  type?: string;
  personnel_profile_id: string;
}

export async function clientGeneratePersonnelMediaUploadUrlAction(
  payload: GeneratePersonnelMediaUploadUrlPayload
): Promise<{ success: boolean; data?: { signed_url: string; file_path: string }; error?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/shift/media/generate-upload-url`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const data = res?.data || res;
    return {
      success: true,
      data: {
        signed_url: data?.signed_url || data?.url,
        file_path: data?.file_path || data?.path || data?.signed_url?.split("?")[0],
      },
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to generate upload URL",
    };
  }
}

export interface AddPersonnelProfileAttachmentPayload {
  personnel_profile_id: string;
  url: string;
  file_name: string;
}

export async function clientAddPersonnelProfileAttachmentAction(
  payload: AddPersonnelProfileAttachmentPayload
): Promise<{ success: boolean; data?: any; error?: string; message?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/attachment`, {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return {
      success: res?.success !== false,
      data: res?.data || res,
      message: res?.message || "Attachment uploaded successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to save attachment",
    };
  }
}

export async function clientDeletePersonnelProfileAttachmentAction(
  attachmentId: string
): Promise<{ success: boolean; error?: string; message?: string }> {
  try {
    const res = await clientApiFetch<any>(`/api/v1/personnel/profile/attachment/${attachmentId}`, {
      method: "DELETE",
    });
    return {
      success: res?.success !== false,
      message: typeof res === "string" ? res : (res?.message || "Attachment deleted successfully"),
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to delete attachment",
    };
  }
}



