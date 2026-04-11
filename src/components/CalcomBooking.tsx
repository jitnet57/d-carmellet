"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

export default function CalcomBooking() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#061B0E" } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <div className="w-full py-24 bg-cream overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 text-center mb-16">
        <span className="font-sans text-[10px] tracking-[0.2em] text-gold uppercase font-bold mb-4 block">Reservation</span>
        <h2 className="font-newsreader italic text-4xl md:text-5xl font-bold text-forest mb-6">
          가장 여유로운 순간을 선점하세요
        </h2>
        <p className="font-sans text-muted max-w-xl mx-auto">
          스몰웨딩 상담 투어 및 케이터링 미팅은 100% 예약제로 운영됩니다. 
          아래 달력에서 비어있는 시간을 선택해 주시면 전문 매니저가 연락드립니다.
        </p>
      </div>
      
      <div className="max-w-4xl mx-auto bg-white shadow-2xl border border-forest/10 p-2 md:p-8 rounded-lg">
        <div 
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          data-cal-link="de-karmeliet/consultation"
          data-cal-config='{"layout":"month_view"}'
        >
          {/* Cal.com embedded here */}
          <div className="h-[600px] flex items-center justify-center text-muted font-sans italic">
            Loading scheduler...
          </div>
        </div>
      </div>
    </div>
  );
}
