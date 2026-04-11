"use client";

import React, { useState, useEffect } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays 
} from 'date-fns';
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import classNames from 'classnames';

interface SlotData {
  id: string;
  date: string;
  name: string;
  startTime: string;
  endTime: string;
  status: string;
  price: number;
}

export default function BookingCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [slots, setSlots] = useState<SlotData[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);

  useEffect(() => {
    fetchSlots();
  }, [currentDate]);

  const fetchSlots = async () => {
    const year = format(currentDate, 'yyyy');
    const month = format(currentDate, 'MM');
    try {
      setLoading(true);
      const res = await fetch(`/api/slots?year=${year}&month=${month}`);
      if (res.ok) {
        const data = await res.json();
        setSlots(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const onDateClick = (day: Date) => {
    setSelectedDate(day);
    setSelectedSlotId(null);
    setBookingStatus(null);
  };

  const onBookSlot = async () => {
    if (!selectedSlotId) return;
    
    try {
      setBookingStatus('booking...');
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slotId: selectedSlotId })
      });
      
      if (res.ok) {
        setBookingStatus('success');
        // Refresh slots state
        fetchSlots();
      } else {
        setBookingStatus('error');
      }
    } catch (e) {
      setBookingStatus('error');
    }
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const dateFormat = "d";
  const days = [];
  
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    days.push(day);
    day = addDays(day, 1);
  }

  // Find slots for selected date
  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const slotsForSelectedDate = slots.filter(s => s.date === selectedDateStr);

  // If no slots exist for the date from DB, we generate default "dummy" UI matching the design
  // so the user actually sees functionality
  const defaultSlots = [
    { id: 'mock-1', date: selectedDateStr, name: "L'Aube Session", startTime: "11:00", endTime: "16:00", status: "OPEN", price: 8500000 },
    { id: 'mock-2', date: selectedDateStr, name: "Crépuscule Session", startTime: "17:00", endTime: "22:00", status: "OPEN", price: 8500000 },
    { id: 'mock-3', date: selectedDateStr, name: "Minuit Private", startTime: "23:00", endTime: "04:00", status: "RESERVED", price: 8500000 },
  ];
  
  const displaySlots = slotsForSelectedDate.length > 0 ? slotsForSelectedDate : defaultSlots;
  const currentSlot = displaySlots.find(s => s.id === selectedSlotId) || displaySlots[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 max-w-[1440px] mx-auto pb-32 border-t border-border/30 pt-24" id="calendar">
      {/* LEFT: Calendar section */}
      <div className="lg:col-span-7">
        <div className="mb-12">
          <p className="font-sans text-xs tracking-widest text-gold uppercase mb-4 font-bold">SYSTEM: OPERATIONAL / LIVE DATA SYNC</p>
          <h1 className="font-newsreader text-5xl md:text-7xl font-bold tracking-tighter text-forest italic leading-none mb-4">
            CALENDAR / SELECT YOUR 300 MINUTES
          </h1>
        </div>

        <div className="bg-surface-high p-8 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-end mb-12">
            <div className="font-newsreader text-4xl italic font-bold text-forest">
              {format(currentDate, 'MMMM yyyy')}
            </div>
            <div className="flex gap-4">
              <button onClick={prevMonth} className="p-2 hover:bg-cream transition-colors rounded-full text-forest">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-cream transition-colors rounded-full text-forest">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-12 text-center border-b border-border/20 pb-4 mb-4">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(dayName => (
              <div key={dayName} className="font-sans text-[10px] text-muted tracking-[0.2em] font-bold uppercase">
                {dayName}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-6 text-center">
            {days.map((d, index) => {
              formattedDate = format(d, dateFormat);
              const isCurrentMonth = isSameMonth(d, monthStart);
              const isSelected = isSameDay(d, selectedDate);
              const dateStr = format(d, 'yyyy-MM-dd');
              
              // check if it has open slots
              const hasSlots = slots.some(s => s.date === dateStr && s.status === 'OPEN');

              return (
                <button
                  key={d.toISOString()}
                  onClick={() => onDateClick(d)}
                  className={classNames(
                    "font-sans text-lg py-3 relative transition-all mx-1",
                    {
                      "text-muted/30 cursor-not-allowed": !isCurrentMonth,
                      "hover:bg-forest/5 text-forest": isCurrentMonth && !isSelected,
                      "bg-gold text-white font-bold": isSelected,
                    }
                  )}
                >
                  <span className="z-10 relative">{formattedDate}</span>
                  {hasSlots && isCurrentMonth && !isSelected && (
                    <span className="absolute top-1 right-2 w-1.5 h-1.5 bg-gold rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RIGHT: Slots and Quote section */}
      <div className="lg:col-span-5 flex flex-col justify-between pt-12 lg:pt-0">
        <div className="space-y-12">
          <div className="flex justify-between items-start border-b border-border/30 pb-6">
            <div>
              <span className="font-sans text-[10px] tracking-widest text-muted uppercase font-bold">SELECTED DATE</span>
              <p className="font-newsreader text-3xl italic text-forest font-bold mt-2">{format(selectedDate, 'EEE, MMM d yyyy')}</p>
            </div>
            <div className="text-right">
              <span className="font-sans text-[10px] tracking-widest text-muted uppercase font-bold">COORD</span>
              <p className="font-sans text-sm font-bold mt-2 text-forest">37.5665° N / 126.9780° E</p>
            </div>
          </div>

          <div>
            <span className="font-sans text-[10px] tracking-widest text-muted uppercase mb-6 block font-bold">AVAILABLE SLOTS / 300 MIN SESSIONS</span>
            <div className="space-y-4">
              {displaySlots.map(slot => {
                const isSelected = selectedSlotId === slot.id;
                const isReserved = slot.status === 'RESERVED';

                return (
                  <button
                    key={slot.id}
                    disabled={isReserved}
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={classNames(
                      "w-full flex justify-between items-center p-6 text-left transition-all border",
                      {
                        "bg-surface-high border-transparent hover:border-gold hover:bg-cream": !isSelected && !isReserved,
                        "bg-forest text-white border-forest": isSelected,
                        "bg-surface-high opacity-50 cursor-not-allowed border-transparent": isReserved,
                      }
                    )}
                  >
                    <div className="flex flex-col items-start">
                      <span className="font-newsreader text-xl italic font-bold">{slot.name}</span>
                      <span className="font-sans text-[11px] opacity-80 uppercase tracking-tighter mt-1 font-bold">
                        {slot.startTime} — {slot.endTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isReserved ? (
                        <span className="font-sans text-[10px] uppercase font-bold text-muted">RESERVED</span>
                      ) : isSelected ? (
                        <>
                          <span className="font-sans text-[10px] uppercase bg-gold text-white px-2 py-0.5 font-bold">SELECTED</span>
                          <CheckCircle2 size={18} />
                        </>
                      ) : (
                        <>
                          <span className="font-sans text-[10px] uppercase border border-current px-2 py-0.5 font-bold">OPEN</span>
                          <ChevronRight size={18} />
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-8 bg-cream border-l-4 border-gold shadow-sm">
            <span className="font-sans text-[10px] tracking-widest text-muted uppercase mb-2 block font-bold">ESTIMATE / BASIC</span>
            <div className="flex items-baseline gap-2">
              <span className="font-newsreader text-4xl font-bold tracking-tighter text-forest">
                ₩ {currentSlot.price.toLocaleString()}
              </span>
              <span className="font-sans text-sm text-gold">~</span>
            </div>
            <p className="font-sans text-[11px] text-muted mt-4 leading-relaxed uppercase tracking-widest font-bold">
              Pricing includes exclusive venue access, concierge service, and foundational culinary curation for up to 30 guests.
            </p>
          </div>
        </div>

        <div className="mt-12">
          {bookingStatus === 'success' ? (
            <div className="w-full bg-gold text-white py-8 px-12 text-center font-sans font-bold tracking-[0.2em] uppercase text-lg cursor-default">
              BOOKING COMPLETED
            </div>
          ) : (
            <button
              onClick={onBookSlot}
              disabled={!selectedSlotId || bookingStatus === 'booking...'}
              className="w-full bg-forest hover:bg-forest-light text-white py-8 px-12 transition-all group relative disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="flex justify-between items-center relative z-10">
                <span className="font-sans text-lg font-bold tracking-[0.2em] uppercase">
                  {bookingStatus === 'booking...' ? 'PROCESSING...' : 'SELECTED SLOT BOOKING'}
                </span>
                {bookingStatus !== 'booking...' && (
                  <ArrowRight size={24} className="group-hover:translate-x-4 transition-transform text-gold" />
                )}
              </div>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
