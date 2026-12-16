"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  MapPin,
  Loader2,
  Search,
  X,
  Building2,
  Receipt,
  Mail,
  Sparkles,
  Plus,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  FilePlus,
} from "lucide-react";
import { GooglePlacesAutocomplete } from "@/components/ui/GooglePlacesAutocomplete";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import {
  createManualInvoiceAction,
  verifyInvoiceNumberAction,
} from "@/actions/dashboard.actions";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { clientFetchCustomersAction } from "@/lib/client-actions";
import { cn } from "@/lib/utils";

export default function NewWorkOrderPage() {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [invoiceDigits, setInvoiceDigits] = useState("");
  const [invoiceDescription, setInvoiceDescription] = useState("");
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [invoiceDueDate, setInvoiceDueDate] = useState("");
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [country, setCountry] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifyingInvoice, setIsVerifyingInvoice] = useState(false);
  const [isInvoiceVerified, setIsInvoiceVerified] = useState(false);
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customers, setCustomers] = useState<any[]>([]);
  const [isCustomersLoading, setIsCustomersLoading] = useState(false);
  const skipVerification = useRef(false);

  useEffect(() => {
    if (!isCustomerDialogOpen) return;

    let cancelled = false;
    // Set loading immediately so stale customer data never flashes when opening
    setIsCustomersLoading(true);

    if (!customerSearch.trim()) {
      const fetchInitial = async () => {
        const res = await clientFetchCustomersAction({
          page: 1,
          search: "",
        });
        if (!cancelled) {
          if (res.success) {
            setCustomers(res.data || []);
          } else {
            toast.error(res.error || "Failed to load customers");
          }
          setIsCustomersLoading(false);
        }
      };
      fetchInitial();

      return () => {
        cancelled = true;
      };
    } else {
      const delayDebounceFn = setTimeout(async () => {
        const res = await clientFetchCustomersAction({
          page: 1,
          search: customerSearch.trim(),
        });
        if (!cancelled) {
          if (res.success) {
            setCustomers(res.data || []);
          } else {
            toast.error(res.error || "Failed to load customers");
          }
          setIsCustomersLoading(false);
        }
      }, 350);

      return () => {
        cancelled = true;
        clearTimeout(delayDebounceFn);
      };
    }
  }, [customerSearch, isCustomerDialogOpen]);

  const handleSelectCustomer = (customer: any) => {
    setSelectedCustomer(customer);
    const name = customer.company_name || `${customer.first_name || ""} ${customer.last_name || ""}`.trim();
    setCustomerName(name);
    setCustomerEmail(customer.email || "");
    setSelectedCustomerId(customer.customer_id || customer.id);

    if (customer.service_address) {
      setStreetAddress(customer.service_address.street || customer.service_address.address || "");
      setCity(customer.service_address.city || "");
      setState(customer.service_address.state || "");
      setZipCode(customer.service_address.zip || "");
      setCountry(customer.service_address.country || "");
      clearError("streetAddress");
      clearError("city");
      clearError("state");
      clearError("zipCode");
      clearError("country");
    }

    setIsCustomerDialogOpen(false);
    clearError("customerName");
    clearError("customerEmail");
  };

  const handleClearSelectedCustomer = () => {
    setSelectedCustomer(null);
    setSelectedCustomerId(null);
    setCustomerName("");
    setCustomerEmail("");
  };

  const clearError = (fieldKey: string) => {
    setErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const copy = { ...prev };
      delete copy[fieldKey];
      return copy;
    });
  };

  const handleGenerateInvoiceNo = async () => {
    setIsVerifyingInvoice(true);
    setIsInvoiceVerified(false);
    let valid = false;
    let digits = "";

    for (let i = 0; i < 5; i++) {
      digits = Math.floor(100000 + Math.random() * 900000).toString();
      const res = await verifyInvoiceNumberAction(digits);
      if (res.success) {
        valid = true;
        break;
      }
    }

    skipVerification.current = true;
    setInvoiceDigits(digits);
    if (!valid) {
      setErrors((prev) => ({
        ...prev,
        invoiceNo: "Could not generate a unique invoice number. Please try again.",
      }));
      setIsInvoiceVerified(false);
    } else {
      clearError("invoiceNo");
      setIsInvoiceVerified(true);
    }
    setIsVerifyingInvoice(false);
  };

  useEffect(() => {
    const verifyManual = async () => {
      if (skipVerification.current) {
        skipVerification.current = false;
        return;
      }
      if (invoiceDigits.length === 6) {
        setIsVerifyingInvoice(true);
        const res = await verifyInvoiceNumberAction(invoiceDigits);
        if (!res.success) {
          setErrors((prev) => ({
            ...prev,
            invoiceNo: res.error || "Invoice number already exists or is invalid.",
          }));
          setIsInvoiceVerified(false);
        } else {
          clearError("invoiceNo");
          setIsInvoiceVerified(true);
        }
        setIsVerifyingInvoice(false);
      } else {
        setIsInvoiceVerified(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      verifyManual();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [invoiceDigits]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      newErrors.customerName = "Customer name is required.";
    }

    if (customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      newErrors.customerEmail = "Please enter a valid email address.";
    }

    if (!invoiceDigits) {
      newErrors.invoiceNo = "Invoice number is required.";
    } else if (invoiceDigits.length !== 6) {
      newErrors.invoiceNo = "Invoice digits must be exactly 6 digits.";
    }

    if (!invoiceAmount) {
      newErrors.invoiceAmount = "Invoice amount is required.";
    } else {
      const amt = parseInt(invoiceAmount, 10);
      if (isNaN(amt) || amt < 0) {
        newErrors.invoiceAmount = "Invoice amount must be a positive number.";
      }
    }

    if (!invoiceDueDate) {
      newErrors.invoiceDueDate = "Invoice due date is required.";
    }

    if (!streetAddress.trim()) {
      newErrors.streetAddress = "Street address is required.";
    }
    if (!city.trim()) {
      newErrors.city = "City is required.";
    }
    if (!state.trim()) {
      newErrors.state = "State is required.";
    }
    if (!zipCode.trim()) {
      newErrors.zipCode = "ZIP Code is required.";
    }
    if (!country.trim()) {
      newErrors.country = "Country is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill in all the required fields.", {
        icon: <AlertCircle className="h-4 w-4 text-red-500" />,
      });
      return;
    }

    setIsSubmitting(true);

    const fullInvoiceNo = `INV-${invoiceDigits}`;
    const fullShippingAddress = `${streetAddress}, ${city}, ${state}, ${zipCode}, ${country}`;

    const payload = {
      customer_id: selectedCustomerId || undefined,
      customer_name: customerName.trim(),
      customer_email: customerEmail.trim(),
      invoice_no: fullInvoiceNo,
      invoice_description: invoiceDescription.trim(),
      invoice_amount: parseInt(invoiceAmount, 10),
      due_date: invoiceDueDate,
      shipping_address: {
        street: streetAddress.trim(),
        city: city.trim(),
        state: state.trim(),
        zip: zipCode.trim(),
        country: country.trim(),
        address: fullShippingAddress,
      },
    };

    try {
      const res = await createManualInvoiceAction(payload);
      if (res.success) {
        toast.success(`Work Order ${fullInvoiceNo} created successfully!`);
        if (res.invoice_id) {
          router.push(`/invoices/${res.invoice_id}`);
        } else {
          router.push("/dashboard");
        }
      } else {
        toast.error(res.error || "Failed to create work order.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push("/dashboard");
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 max-w-[1100px] mx-auto space-y-4 sm:space-y-6 animate-in fade-in duration-500 font-sans">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-slate-700 text-[13px] mb-1">
          <Link href="/dashboard" className="hover:text-[#0064cb] transition-colors">
            Dashboard
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-600 font-medium">Create New Work Order</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2.5 bg-white rounded-lg border border-slate-200 text-slate-700 hover:text-[#0064cb] hover:border-blue-200 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Create New Work Order
            </h1>
            <p className="text-[13px] text-slate-500 font-medium">
              Fill in the details below to generate a new manual invoice and dispatch order.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="border border-slate-200/90 shadow-sm rounded-xl overflow-hidden bg-white">
          <CardContent className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-7">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0064cb] flex items-center justify-center shrink-0 border border-blue-100">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900 leading-tight">
                      Customer Information
                    </h2>
                    <p className="text-xs text-slate-500">
                      Select an existing customer or enter client details manually.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto pt-1 sm:pt-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCustomerDialogOpen(true)}
                    className="w-full sm:w-auto h-9 px-3 rounded-md border-blue-200 bg-blue-50/50 text-[#0064cb] hover:bg-blue-100/60 font-semibold text-xs transition-all shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Search className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Select Customer from List</span>
                  </Button>
                  <Link
                    href="/users-directory/customers?returnTo=/new-work-order"
                    className="w-full sm:w-auto h-9 px-3 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs transition-all flex items-center justify-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Create New Customer</span>
                  </Link>
                </div>
              </div>

              {selectedCustomerId ? (
                <div className="p-4 rounded-lg border border-blue-100 bg-blue-50/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Avatar className="h-11 w-11 border-2 border-white shadow-sm">
                      <AvatarFallback className="bg-[#0064cb] text-white font-bold text-sm">
                        {customerName ? customerName.slice(0, 2).toUpperCase() : "CU"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">
                          {customerName}
                        </span>
                      </div>
                      {customerEmail && (
                        <p className="text-xs text-slate-500 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          {customerEmail}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setIsCustomerDialogOpen(true)}
                      className="h-8 rounded-lg text-xs font-semibold text-slate-700 hover:text-[#0064cb]"
                    >
                      Change
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleClearSelectedCustomer}
                      className="h-8 rounded-lg text-xs font-semibold border border-red-200 bg-white text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-all cursor-pointer"
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  <div className="space-y-1.5">
                    <Label htmlFor="customer_name" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      Customer Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="customer_name"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        clearError("customerName");
                      }}
                      placeholder="Enter customer name"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.customerName && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.customerName && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="customer_email" className="text-xs font-bold text-slate-700">
                      Customer Email
                    </Label>
                    <Input
                      id="customer_email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => {
                        setCustomerEmail(e.target.value);
                        clearError("customerEmail");
                      }}
                      placeholder="Enter customer email"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.customerEmail && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.customerEmail && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.customerEmail}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2.5 pb-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">
                    Invoice & Billing Details
                  </h2>
                  <p className="text-xs text-slate-500">
                    Set invoice number, total amount, payment due date, and service details.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="invoice_no" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      Invoice Number <span className="text-red-500">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <div
                        className={cn(
                          "flex flex-1 rounded-lg border bg-slate-50/60 overflow-hidden focus-within:bg-white focus-within:border-[#0064cb] focus-within:ring-2 focus-within:ring-blue-100 transition-all min-w-0",
                          errors.invoiceNo
                            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-100"
                            : isInvoiceVerified
                              ? "border-emerald-300"
                              : "border-slate-200"
                        )}
                      >
                        <span className="bg-slate-100 text-slate-600 px-2.5 sm:px-3.5 text-xs font-bold flex items-center justify-center border-r border-slate-200 select-none shrink-0">
                          INV-
                        </span>
                        <Input
                          id="invoice_no"
                          maxLength={6}
                          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none h-10 w-full bg-transparent text-slate-900 font-semibold tracking-wider text-sm min-w-0 px-2.5 sm:px-3"
                          value={invoiceDigits}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").substring(0, 6);
                            setInvoiceDigits(val);
                            clearError("invoiceNo");
                          }}
                          placeholder="123456"
                        />
                        {isInvoiceVerified && (
                          <span className="pr-2.5 sm:pr-3 flex items-center text-emerald-500 shrink-0" title="Verified Available">
                            <CheckCircle2 className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleGenerateInvoiceNo}
                        disabled={isVerifyingInvoice}
                        className="h-10 px-3 sm:px-3.5 rounded-lg border-[#0064cb] text-[#0064cb] bg-white hover:bg-blue-50 hover:border-[#0052ae] hover:text-[#0052ae] font-semibold text-xs shrink-0 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                        title="Auto-generate a unique 6-digit invoice number"
                      >
                        {isVerifyingInvoice ? (
                          <Loader2 className="h-4 w-4 animate-spin text-[#0064cb]" />
                        ) : (
                          <>
                            <span>Generate</span>
                          </>
                        )}
                      </Button>
                    </div>
                    {errors.invoiceNo ? (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.invoiceNo}
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-400 font-medium">
                        Type a 6-digit number or click Generate to get a unique one.
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="invoice_amount" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      Invoice Amount ($) <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm pointer-events-none select-none">
                        $
                      </div>
                      <Input
                        id="invoice_amount"
                        value={invoiceAmount}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          setInvoiceAmount(val);
                          clearError("invoiceAmount");
                        }}
                        placeholder="0"
                        className={cn(
                          "h-10 pl-8 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-semibold text-slate-900 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                          errors.invoiceAmount && "border-red-500 focus:border-red-500 focus:ring-red-100"
                        )}
                      />
                    </div>
                    {errors.invoiceAmount ? (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.invoiceAmount}
                      </p>
                    ) : (
                      <p className="text-[11px] text-slate-400 font-medium">
                        Whole positive integers only (no decimals or negative values)
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="invoice_due_date" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      Invoice Due Date <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="invoice_due_date"
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={invoiceDueDate}
                      onChange={(e) => {
                        setInvoiceDueDate(e.target.value);
                        clearError("invoiceDueDate");
                      }}
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all block w-full sm:max-w-xs [&::-webkit-calendar-picker-indicator]:cursor-pointer",
                        errors.invoiceDueDate && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.invoiceDueDate && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.invoiceDueDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <Label htmlFor="invoice_description" className="text-xs font-bold text-slate-700">
                    Service Description
                  </Label>
                  <textarea
                    id="invoice_description"
                    rows={3}
                    value={invoiceDescription}
                    onChange={(e) => setInvoiceDescription(e.target.value)}
                    placeholder="Enter service description and duties..."
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-sm text-slate-900 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all resize-y min-h-[85px]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2.5 pb-1">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">
                    Service Address <span className="text-red-500">*</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Site or property where guard duties and patrol will take place.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div className="space-y-1.5">
                  <Label htmlFor="street_address" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    Street Address <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 z-10 pointer-events-none" />
                    <GooglePlacesAutocomplete
                      placeholder="Enter street address..."
                      value={streetAddress}
                      onChange={(val) => {
                        setStreetAddress(val);
                        clearError("streetAddress");
                      }}
                      onAddressSelect={(address) => {
                        setStreetAddress(address.street || "");
                        clearError("streetAddress");
                        if (address.city) {
                          setCity(address.city);
                          clearError("city");
                        }
                        if (address.state) {
                          setState(address.state);
                          clearError("state");
                        }
                        if (address.zip) {
                          setZipCode(address.zip);
                          clearError("zipCode");
                        }
                        if (address.country) {
                          setCountry(address.country);
                          clearError("country");
                        }
                      }}
                      className={cn(
                        "pl-10 h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.streetAddress && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                  </div>
                  {errors.streetAddress && (
                    <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.streetAddress}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="city" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      City <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="city"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        clearError("city");
                      }}
                      placeholder="Enter City"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.city && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.city && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="state" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      State <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="state"
                      value={state}
                      onChange={(e) => {
                        setState(e.target.value);
                        clearError("state");
                      }}
                      placeholder="Enter State"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.state && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.state && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.state}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="zip_code" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      ZIP Code <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="zip_code"
                      maxLength={10}
                      value={zipCode}
                      onChange={(e) => {
                        setZipCode(e.target.value.slice(0, 10));
                        clearError("zipCode");
                      }}
                      placeholder="Enter ZIP Code"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.zipCode && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.zipCode && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.zipCode}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="country" className="text-xs font-bold text-slate-700 flex items-center gap-1">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="country"
                      value={country}
                      onChange={(e) => {
                        setCountry(e.target.value);
                        clearError("country");
                      }}
                      placeholder="Enter Country"
                      className={cn(
                        "h-10 rounded-lg bg-slate-50/60 border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:border-[#0064cb] focus:ring-2 focus:ring-blue-100 transition-all",
                        errors.country && "border-red-500 focus:border-red-500 focus:ring-red-100"
                      )}
                    />
                    {errors.country && (
                      <p className="text-[12px] text-red-500 font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.country}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 sm:pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-500 text-center sm:text-left">
                Fields marked with <span className="text-red-500 font-bold">*</span> are required to generate the work order.
              </p>
              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  onClick={handleCancel}
                  className="w-full sm:w-auto h-10 px-5 rounded-lg border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-sm transition-all cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto h-10 px-5 sm:px-7 rounded-lg bg-[#0064cb] hover:bg-[#0052ae] text-white font-semibold text-sm shadow-md shadow-blue-200 transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <FilePlus className="h-4 w-4 shrink-0" />
                      <span>Create Work Order</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </form>

      <Dialog open={isCustomerDialogOpen} onOpenChange={setIsCustomerDialogOpen}>
        <DialogContent className="w-[95vw] sm:max-w-3xl max-h-[88vh] flex flex-col bg-white rounded-xl p-0 overflow-hidden border-0 shadow-2xl">
          <div className="p-5 border-b border-slate-100 bg-slate-50/50">
            <DialogHeader className="space-y-1">
              <DialogTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#0064cb]" />
                Select Customer from Directory
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Search and choose a client to automatically fill customer name, email, and service address.
              </DialogDescription>
            </DialogHeader>

            <div className="relative mt-3.5">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search customers by company name, contact, or email..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="pl-10 h-10 rounded-lg bg-white border-slate-200 text-sm font-medium focus:border-[#0064cb] focus:ring-2 focus:ring-blue-50 transition-all"
                autoFocus
              />
              {customerSearch && (
                <button
                  type="button"
                  onClick={() => setCustomerSearch("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 max-h-[420px]">
            {isCustomersLoading ? (
              <div className="grid grid-cols-1 gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border border-slate-100 bg-white flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <Skeleton className="h-9 w-9 rounded-full shrink-0" />
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <Skeleton className="h-4 w-40 sm:w-56" />
                        <Skeleton className="h-3 w-28 sm:w-44" />
                      </div>
                    </div>
                    <Skeleton className="h-7 w-16 rounded-md shrink-0" />
                  </div>
                ))}
              </div>
            ) : customers.length === 0 ? (
              <div className="py-14 text-center space-y-3">
                <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-700">No customers found</p>
                  <p className="text-xs text-slate-400">
                    Try searching with another keyword or create a new customer.
                  </p>
                </div>
                <Link
                  href="/users-directory/customers?returnTo=/new-work-order"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0064cb] hover:underline pt-2"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Customer in Directory
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {customers.map((c: any) => {
                  const displayName = c.company_name || `${c.first_name || ""} ${c.last_name || ""}`.trim() || "Unnamed Customer";
                  const contactPerson = c.company_name ? `${c.first_name || ""} ${c.last_name || ""}`.trim() : "";
                  const initials = displayName.slice(0, 2).toUpperCase();

                  return (
                    <div
                      key={c.id || c.customer_id}
                      onClick={() => handleSelectCustomer(c)}
                      className="p-3 rounded-lg border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/30 transition-all flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar className="h-9 w-9 shrink-0 border border-slate-200">
                          <AvatarFallback className="bg-slate-100 text-slate-700 font-bold text-xs group-hover:bg-[#0064cb] group-hover:text-white transition-colors">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate group-hover:text-[#0064cb] transition-colors">
                            {displayName}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-slate-500 truncate flex-wrap">
                            {contactPerson && (
                              <span className="font-medium text-slate-600 truncate">{contactPerson}</span>
                            )}
                            {contactPerson && c.email && <span className="text-slate-300">•</span>}
                            {c.email && <span className="truncate">{c.email}</span>}
                          </div>
                        </div>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        className="h-7 px-2.5 rounded-md text-xs font-semibold bg-white border border-slate-200 text-slate-700 group-hover:bg-[#0064cb] group-hover:text-white group-hover:border-[#0064cb] transition-all shrink-0"
                      >
                        Select
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="p-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              {isCustomersLoading ? "Loading customers..." : `Showing ${customers.length} customer${customers.length === 1 ? "" : "s"}`}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsCustomerDialogOpen(false)}
              className="h-8 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
