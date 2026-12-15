"use client";

import React, { useRef, useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { recordNavigation } from "@/lib/navigation-history";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Info, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchCalendarShiftsAction } from "@/actions/dashboard.actions";
import "./calendar.css";

const VIEW_MAP: Record<string, string> = {
  dayGridMonth: "month",
  listWeek: "week",
  listDay: "day",
};

const REVERSE_VIEW_MAP: Record<string, string> = {
  month: "dayGridMonth",
  dayGridMonth: "dayGridMonth",
  week: "listWeek",
  listWeek: "listWeek",
  "week-list": "listWeek",
  day: "listDay",
  listDay: "listDay",
  "day-list": "listDay",
};

function CalendarContent() {
  const searchParams = useSearchParams();
  const urlView = searchParams.get("view") || searchParams.get("tab");
  const initialViewName = urlView ? (REVERSE_VIEW_MAP[urlView] || "dayGridMonth") : "dayGridMonth";

  const calendarRef = useRef<FullCalendar>(null);
  const [currentView, setCurrentView] = useState(initialViewName);
  const [currentDate, setCurrentDate] = useState("");
  const [showFullDuration, setShowFullDuration] = useState(false);
  const [showLegend, setShowLegend] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showMoreModal, setShowMoreModal] = useState<{ date: Date; events: any[] } | null>(null);
  const [totalShifts, setTotalShifts] = useState<number | null>(null);

  const handlePrev = () => {
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.prev();
    updateCurrentDate(calendarApi);
  };

  const handleNext = () => {
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.next();
    updateCurrentDate(calendarApi);
  };

  const handleToday = () => {
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.today();
    updateCurrentDate(calendarApi);
  };

  useEffect(() => {
    if (urlView) {
      const targetView = REVERSE_VIEW_MAP[urlView] || "dayGridMonth";
      if (targetView !== currentView) {
        setCurrentView(targetView);
        const calendarApi = calendarRef.current?.getApi();
        calendarApi?.changeView(targetView);
        updateCurrentDate(calendarApi);
      }
    }
  }, [urlView]);

  const changeView = (viewName: string) => {
    const calendarApi = calendarRef.current?.getApi();
    calendarApi?.changeView(viewName);
    setCurrentView(viewName);
    updateCurrentDate(calendarApi);

    const param = VIEW_MAP[viewName] || "month";
    const newUrl = `/calendar?view=${param}`;
    window.history.replaceState(null, "", newUrl);
    recordNavigation(newUrl);
  };

  const updateCurrentDate = (calendarApi: any) => {
    if (calendarApi) {
      setCurrentDate(calendarApi.view.title);
    }
  };

  const fetchEvents = useCallback(async (fetchInfo: any, successCallback: any, failureCallback: any) => {
    try {
      const from_date = fetchInfo.start.toISOString().split("T")[0];
      const to_date = fetchInfo.end.toISOString().split("T")[0];

      const res = await fetchCalendarShiftsAction(from_date, to_date);
      console.log("[Calendar Page] fetchCalendarShiftsAction response:", res);
      if (res.success && res.data) {
        const events = res.data.map((shift: any) => {
          let bgColor = shift.color || "#9ca3af";
          const start = shift.start_time ? shift.start_time.substring(0, 19) : shift.start_time;
          const end = shift.end_time ? shift.end_time.substring(0, 19) : shift.end_time;

          const assignedGuard = shift.assigned_guard
            ? (typeof shift.assigned_guard === "object"
                ? shift.assigned_guard.name || shift.assigned_guard.guard_name || `${shift.assigned_guard.first_name || ""} ${shift.assigned_guard.last_name || ""}`.trim()
                : String(shift.assigned_guard).trim())
            : null;

          return {
            id: shift.shift_id,
            title: `${shift.customer_name} [${shift.invoice_no}] - ${shift.service_address}`,
            start: start,
            backgroundColor: bgColor,
            borderColor: "transparent",
            textColor: "#ffffff",
            extendedProps: {
              shift_no: shift.shift_no,
              end_str: end,
              assigned_guard: assignedGuard
            }
          };
        });
        successCallback(events);
        setTotalShifts(res.count ?? res.data.length);
      } else {
        console.error("Failed to fetch calendar shifts", res.error);
        successCallback([]);
      }
    } catch (error) {
      console.error(error);
      failureCallback(error);
    }
  }, []);

  return (
    <div className="p-0 sm:p-4 md:p-8 space-y-4 max-w-[1600px] mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 border-b-2 border-[#0064cb] pb-3 -mb-[13px]">
            <CalendarIcon className="w-5 h-5 text-[#0064cb]" />
            <span className="font-bold text-[#0064cb]">Calendar</span>
          </div>
          {totalShifts !== null && (
            <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
              <span className="text-xs font-semibold text-slate-500">Total Shifts :</span>
              <span className="text-sm font-extrabold text-[#0064cb]">{totalShifts}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <span className="text-[14px] font-bold text-[#0064cb]">Show full duration</span>
            <button
              onClick={() => setShowFullDuration(!showFullDuration)}
              className={`relative inline-flex h-[22px] w-[42px] items-center rounded-full transition-colors cursor-pointer ${showFullDuration ? 'bg-[#0064cb]' : 'bg-slate-300'}`}
            >
              <span className={`inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow transition-transform duration-200 ease-in-out ${showFullDuration ? 'translate-x-[22px]' : 'translate-x-[3px]'}`} />
            </button>
          </div>

          <button
            onClick={() => setShowLegend(!showLegend)}
            className="relative w-8 h-8 rounded-full border-2 border-[#0064cb] flex items-center justify-center transition-all cursor-pointer bg-white text-[#0064cb] hover:bg-blue-50 active:scale-95"
            title="Toggle Legend"
          >
            <Info className="w-[18px] h-[18px]" strokeWidth={2.5} />
            {showLegend && (
              <div className="absolute w-[24px] h-[2px] bg-[#0064cb] rotate-45 rounded-full" />
            )}
          </button>
        </div>
      </div>

      {showLegend && (
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-3 px-4 bg-white rounded-lg shadow-sm border border-slate-100 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#9ca3af]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shift Created - No Guard Assigned</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#3b82f6]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shift Planned - Awaiting Guard Acceptance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#f59e0b]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shift Accepted - Waiting to Start</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#228b22]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shift In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#023020]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shift Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[#ef4444]"></div>
            <span className="text-[13px] font-semibold text-slate-600">- Shifts with Issues</span>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-2 rounded-xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between w-full md:w-auto gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button variant="outline" size="icon" onClick={handlePrev} className="h-9 w-9 border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleNext} className="h-9 w-9 border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer">
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button onClick={handleToday} variant="secondary" className="h-9 px-3 sm:px-4 font-bold bg-slate-500 text-white hover:bg-slate-600 cursor-pointer transition-colors ml-1 sm:ml-2 rounded-md text-xs sm:text-sm">
              Today
            </Button>
          </div>

          <h2 className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight md:hidden truncate max-w-[140px]" title={currentDate}>
            {currentDate}
          </h2>
        </div>

        <h2 className="text-xl font-bold text-slate-800 tracking-tight hidden md:block">
          {currentDate || "Calendar"}
        </h2>

        <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 w-full md:w-auto justify-between md:justify-start">
          <button
            onClick={() => changeView("dayGridMonth")}
            className={`flex-1 md:flex-none px-3 sm:px-5 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-all cursor-pointer text-center ${currentView === "dayGridMonth"
              ? "bg-blue-100 text-[#0064cb] shadow-sm"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
          >
            Month
          </button>
          <button
            onClick={() => changeView("listWeek")}
            className={`flex-1 md:flex-none px-3 sm:px-5 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-all cursor-pointer text-center ${currentView === "listWeek"
              ? "bg-blue-100 text-[#0064cb] shadow-sm"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
          >
            Week List
          </button>
          <button
            onClick={() => changeView("listDay")}
            className={`flex-1 md:flex-none px-3 sm:px-5 py-1.5 text-xs sm:text-sm font-bold rounded-md transition-all cursor-pointer text-center ${currentView === "listDay"
              ? "bg-blue-100 text-[#0064cb] shadow-sm"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
          >
            Day List
          </button>
        </div>
      </div>

      <div className={`relative bg-white p-2 sm:p-4 rounded-xl shadow-lg border border-slate-100 min-h-[600px] flex flex-col calendar-wrapper ${!showFullDuration ? 'truncate-events' : ''}`}>

        {(selectedEvent || showMoreModal) && (
          <div className="absolute inset-0 z-50 bg-slate-900/10 backdrop-blur-[2px] rounded-xl transition-all duration-300"></div>
        )}

        {isLoading && currentView === "dayGridMonth" && (
          <div className="absolute inset-0 z-50 bg-white rounded-xl overflow-hidden">
            <div className="grid grid-cols-7 border-b border-slate-100">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="py-3 text-center">
                  <div className="h-4 w-8 bg-slate-200 animate-pulse rounded mx-auto"></div>
                </div>
              ))}
            </div>
            {Array.from({ length: 5 }).map((_, rowIdx) => (
              <div key={rowIdx} className="grid grid-cols-7" style={{ minHeight: '110px' }}>
                {Array.from({ length: 7 }).map((_, colIdx) => (
                  <div key={colIdx} className="border border-slate-100 p-2 flex flex-col gap-1.5">
                    <div className="h-5 w-5 bg-slate-200 animate-pulse rounded-full ml-auto mb-1" style={{ animationDelay: `${(rowIdx * 7 + colIdx) * 30}ms` }}></div>
                    {colIdx % 3 !== 2 && (
                      <div className="h-6 rounded animate-pulse" style={{ backgroundColor: ['#dbeafe', '#fef3c7', '#d1fae5', '#ede9fe'][(rowIdx * 7 + colIdx) % 4], animationDelay: `${(rowIdx * 7 + colIdx) * 40}ms` }} />
                    )}
                    {(rowIdx + colIdx) % 4 === 1 && (
                      <div className="h-6 rounded animate-pulse" style={{ backgroundColor: ['#fce7f3', '#dbeafe', '#fef3c7', '#d1fae5'][(rowIdx * 7 + colIdx) % 4], animationDelay: `${(rowIdx * 7 + colIdx) * 60}ms` }} />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {isLoading && (currentView === "listWeek" || currentView === "listDay") && (
          <div className="absolute inset-0 z-50 bg-white rounded-xl overflow-hidden p-2">
            {Array.from({ length: currentView === "listDay" ? 1 : 3 }).map((_, groupIdx) => (
              <div key={groupIdx} className="mb-3">
                <div className="flex items-center justify-between bg-slate-50 px-4 py-3 rounded-lg mb-1">
                  <div className="h-4 w-24 bg-slate-300 animate-pulse rounded" style={{ animationDelay: `${groupIdx * 100}ms` }}></div>
                  <div className="h-4 w-28 bg-slate-200 animate-pulse rounded" style={{ animationDelay: `${groupIdx * 120}ms` }}></div>
                </div>
                {Array.from({ length: groupIdx === 0 ? 4 : groupIdx === 1 ? 3 : 2 }).map((_, rowIdx) => {
                  const colors = ['#dbeafe', '#fef3c7', '#d1fae5', '#ede9fe', '#fce7f3'];
                  const bg = colors[(groupIdx * 5 + rowIdx) % colors.length];
                  return (
                    <div
                      key={rowIdx}
                      className="flex items-center gap-4 px-4 py-3 rounded-lg mb-1 animate-pulse"
                      style={{ backgroundColor: bg, animationDelay: `${(groupIdx * 4 + rowIdx) * 60}ms` }}
                    >
                      <div className="h-4 w-24 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}></div>
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: 'rgba(0,0,0,0.15)' }}></div>
                      <div className="h-4 flex-1 rounded" style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}></div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {selectedEvent && (
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] transition-all duration-300">
            <div className="bg-white rounded-xl shadow-2xl border border-slate-100 w-[750px] max-w-[92vw] overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Shift Details</h3>
                <button onClick={() => setSelectedEvent(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-5 h-5 cursor-pointer" />
                </button>
              </div>
              <div className="p-5">
                <Link
                  href={`/shift/view?shift_id=${selectedEvent.id}&from=calendar&view=${VIEW_MAP[currentView] || "month"}`}
                  className="block"
                >
                  <div
                    className="p-4 rounded-lg border-l-[3px] cursor-pointer hover:opacity-90 hover:translate-x-0.5 transition-all"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${selectedEvent.backgroundColor} 15%, transparent)`,
                      borderColor: selectedEvent.backgroundColor,
                      color: selectedEvent.backgroundColor
                    }}
                  >
                    <div className="font-bold mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-[6px] h-[6px] rounded-full" style={{ backgroundColor: selectedEvent.backgroundColor }}></div>
                        {selectedEvent.start?.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                        {selectedEvent.end ? ` - ${selectedEvent.end.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : ''}
                      </div>
                      {selectedEvent.shift_no && (
                        <span
                          className="text-xs font-bold px-2.5 py-0.5 rounded border tracking-wide"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${selectedEvent.backgroundColor} 25%, transparent)`,
                            borderColor: `color-mix(in srgb, ${selectedEvent.backgroundColor} 40%, transparent)`
                          }}
                        >
                          Shift No: {selectedEvent.shift_no}
                        </span>
                      )}
                    </div>
                    <div className="font-semibold text-[14px] leading-relaxed ml-[14px]">{selectedEvent.title}</div>
                    {selectedEvent.assigned_guard ? (
                      <div className="mt-3 ml-[14px] inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-white rounded-md border border-slate-200 shadow-2xs">
                        <User className="w-3.5 h-3.5 text-[#0064cb] shrink-0" />
                        <span className="text-slate-500 font-medium">Assigned Guard:</span>
                        <span className="font-bold text-slate-900">{selectedEvent.assigned_guard}</span>
                      </div>
                    ) : (
                      <div className="mt-3 ml-[14px] text-xs text-slate-400 italic">
                        No Guard Assigned
                      </div>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {showMoreModal && (
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[9999] transition-all duration-300">
            <div className="bg-white rounded-xl shadow-2xl border border-slate-100 w-[750px] max-w-[92vw] overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">
                  {formatDate(showMoreModal.date, false)}
                </h3>
                <button onClick={() => setShowMoreModal(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-5 h-5 cursor-pointer" />
                </button>
              </div>
              <div className="p-4 max-h-[400px] overflow-y-auto">
                <div className="flex flex-col gap-2">
                  {showMoreModal.events.map((event: any, idx: number) => (
                    <div
                      key={event.id || idx}
                      className="p-3 rounded-lg border-l-[3px] cursor-pointer hover:opacity-90 transition-opacity"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${event.backgroundColor} 15%, transparent)`,
                        borderColor: event.backgroundColor,
                        color: event.backgroundColor
                      }}
                      onClick={() => {
                        setShowMoreModal(null);
                        setSelectedEvent({
                          id: event.id,
                          shift_no: event.extendedProps?.shift_no,
                          title: event.title,
                          start: event.start,
                          end: event.extendedProps?.end_str ? new Date(event.extendedProps.end_str) : event.end,
                          backgroundColor: event.backgroundColor,
                          assigned_guard: event.extendedProps?.assigned_guard
                        });
                      }}
                    >
                      <div className="font-bold mb-1 flex items-center justify-between gap-2 text-[13px]">
                        <div className="flex items-center gap-2">
                          <div className="w-[6px] h-[6px] rounded-full" style={{ backgroundColor: event.backgroundColor }}></div>
                          {event.start?.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                        </div>
                        {event.extendedProps?.shift_no && (
                          <span
                            className="text-[11px] font-bold px-1.5 py-0.5 rounded border tracking-wide"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${event.backgroundColor} 25%, transparent)`,
                              borderColor: `color-mix(in srgb, ${event.backgroundColor} 40%, transparent)`
                            }}
                          >
                            Shift No: {event.extendedProps.shift_no}
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-[14px] ml-[14px] truncate">{event.title}</div>
                      {event.extendedProps?.assigned_guard && (
                        <div className="ml-[14px] mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white/90 px-2 py-0.5 rounded border border-slate-200">
                          <User className="w-3 h-3 text-[#0064cb] shrink-0" />
                          <span className="text-slate-500 font-normal">Assigned:</span>
                          <span className="font-bold">{event.extendedProps.assigned_guard}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 min-h-0">
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
            initialView={initialViewName}
            events={fetchEvents}
            headerToolbar={false}
            height="auto"
            dayMaxEvents={2}
            displayEventEnd={showFullDuration}
            moreLinkContent={(args) => "+" + args.num + " more"}
            moreLinkClick={(arg) => {
              const events = arg.allSegs.map((seg: any) => seg.event);
              setShowMoreModal({ date: arg.date, events });
              return "function";
            }}
            eventDisplay="list-item"
            noEventsContent={() => (
              <div className="flex flex-col items-center justify-center text-center py-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-3 shadow-xs">
                  <CalendarIcon className="w-6 h-6 text-[#0064cb]" />
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-800">
                  No events to display
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xs">
                  There are no shifts scheduled for this period.
                </p>
              </div>
            )}
            loading={(loadingState) => setIsLoading(loadingState)}
            viewDidMount={(info) => setCurrentDate(info.view.title)}
            eventDidMount={(info) => {
              const color = info.event.backgroundColor;
              if (color) {
                info.el.style.setProperty('--event-color', color);
                info.el.style.setProperty('--event-color-light', `color-mix(in srgb, ${color} 15%, transparent)`);
              }
            }}
            eventContent={(eventInfo) => {
              const isListView = eventInfo.view.type.startsWith("list");
              const shiftNo = eventInfo.event.extendedProps?.shift_no;
              const endStr = eventInfo.event.extendedProps?.end_str;
              const assignedGuard = eventInfo.event.extendedProps?.assigned_guard;
              
              let formattedEnd = "";
              if (showFullDuration && endStr) {
                const endObj = new Date(endStr);
                formattedEnd = endObj.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(' AM', 'am').replace(' PM', 'pm').replace(' am', 'am').replace(' pm', 'pm');
              }

              if (isListView) {
                return (
                  <div className="flex flex-col w-full">
                    <span className="fc-event-title leading-normal">
                      {formattedEnd && (
                        <span className="font-semibold text-[#0064cb] mr-2 text-[11px] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 whitespace-nowrap">
                          Till {formattedEnd}
                        </span>
                      )}
                      {eventInfo.event.title}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-1.5 flex-wrap sm:flex-nowrap">
                      {assignedGuard ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-800 bg-white/90 px-2 py-0.5 rounded border border-slate-200/80 shadow-2xs">
                          <User className="w-3.5 h-3.5 text-[#0064cb] shrink-0" />
                          <span className="text-slate-500 font-medium">Assigned:</span>
                          <span className="font-bold text-slate-900">{assignedGuard}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 italic bg-white/60 px-2 py-0.5 rounded border border-slate-200/60">
                          No Guard Assigned
                        </span>
                      )}
                      {shiftNo && (
                        <span className="text-[11px] font-extrabold tracking-wider opacity-90 select-none ml-auto">
                          #SH-{shiftNo}
                        </span>
                      )}
                    </div>
                  </div>
                );
              }

              let customTimeText = eventInfo.timeText;
              if (formattedEnd) {
                 customTimeText = `${eventInfo.timeText} - ${formattedEnd}`;
              }

              return (
                <div className="flex flex-col min-w-0 w-full" title={assignedGuard ? `${eventInfo.event.title} • Assigned: ${assignedGuard}` : eventInfo.event.title}>
                  <div className="flex items-center gap-1 truncate">
                    {customTimeText && <span className="fc-event-time shrink-0">{customTimeText}</span>}
                    <span className="fc-event-title truncate">{eventInfo.event.title}</span>
                  </div>
                  {assignedGuard && (
                    <span className="text-[10px] font-semibold text-slate-800/90 truncate flex items-center gap-0.5 mt-0.5">
                      <User className="w-2.5 h-2.5 text-[#0064cb] shrink-0 inline" />
                      <span className="truncate">{assignedGuard}</span>
                    </span>
                  )}
                </div>
              );
            }}
            eventClick={(info) => {
              setSelectedEvent({
                id: info.event.id,
                shift_no: info.event.extendedProps?.shift_no,
                title: info.event.title,
                start: info.event.start,
                end: info.event.extendedProps?.end_str ? new Date(info.event.extendedProps.end_str) : info.event.end,
                backgroundColor: info.event.backgroundColor || info.el.style.getPropertyValue('--event-color'),
                assigned_guard: info.event.extendedProps?.assigned_guard
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={null}>
      <CalendarContent />
    </Suspense>
  );
}
