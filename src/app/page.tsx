import Image from "next/image";
import { ArrowRight, MapPin, Search, Utensils, Users } from "lucide-react";
import CalcomBooking from "@/components/CalcomBooking";
import PhotoGallery from "@/components/PhotoGallery";
import AIChatbot from "@/components/AIChatbot";
import { Volume2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Header */}
      <header className="bg-cream/80 backdrop-blur-xl sticky top-0 z-50 border-b border-forest/10 flex justify-between items-center w-full px-4 md:px-8 py-6 mx-auto">
        <div className="font-newsreader font-bold text-2xl tracking-tighter text-forest">DE KARMELIET</div>
        <nav className="hidden md:flex gap-12 items-center">
          <a className="font-newsreader italic text-lg tracking-tight text-forest/90 hover:text-gold transition-colors" href="#hero">SPACE</a>
          <a className="font-newsreader italic text-lg tracking-tight text-forest/90 hover:text-gold transition-colors" href="#problem">PHILOSOPHY</a>
          <a className="font-newsreader italic text-lg tracking-tight text-forest/90 hover:text-gold transition-colors" href="#services">SERVICES</a>
          <a className="font-newsreader italic text-lg tracking-tight text-forest/90 hover:text-gold transition-colors" href="#testimonials">STORIES</a>
        </nav>
        <div className="flex items-center gap-4 md:gap-6">
          <span className="hidden md:inline font-sans text-[10px] uppercase tracking-[0.1em] text-forest font-bold">AVAILABILITY: LIVE</span>
          <button className="bg-forest text-white font-sans text-[12px] uppercase tracking-[0.1em] px-4 md:px-5 py-2 hover:opacity-70 transition-opacity duration-300 font-bold">
            BOOK YOUR 300 MINUTES
          </button>
        </div>
      </header>

      <main className="flex-1 w-full flex flex-col">
          {/* Section 1: Hero Dual Split */}
          <section id="hero" className="w-full h-[120vh] md:h-[90vh] flex flex-col md:flex-row relative overflow-hidden">
            
            {/* Split 1: Small Wedding */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full relative group">
              <Image src="/venue.png" alt="Small Wedding" fill className="object-cover grayscale-[15%] group-hover:transform group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000 object-center" priority />
              <div className="absolute inset-0 bg-forest/40 group-hover:bg-forest/20 transition-colors duration-1000"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col items-start z-10 text-white">
                <span className="font-sans text-[10px] tracking-widest font-bold uppercase mb-4 text-gold group-hover:text-white transition-colors">Private Venue</span>
                <h2 className="font-newsreader italic text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 drop-shadow-md">
                  300분의 여유<br/>도심 속 스몰 웨딩
                </h2>
                <p className="font-sans text-sm md:text-base text-white/80 font-light max-w-sm mb-8 leading-relaxed">
                  하루 두 팀만 모시는 프라이빗 가든 파티. 야생화 테라스에서 온전한 축하를 나누세요.
                </p>
                <div className="flex gap-4">
                  <button className="bg-white text-forest font-sans uppercase font-bold tracking-[0.1em] py-3 px-6 text-xs hover:bg-gold hover:text-white transition-colors">
                    자세히 보기
                  </button>
                  <button className="border border-white/30 text-white font-sans uppercase font-bold tracking-[0.1em] py-3 px-6 text-xs hover:bg-white hover:text-forest transition-colors backdrop-blur-sm">
                    상담 예약
                  </button>
                </div>
              </div>
            </div>

            {/* Split 2: Out Catering */}
            <div className="w-full md:w-1/2 h-1/2 md:h-full relative group">
              <Image src="/cuisine.png" alt="Premium Out-Catering" fill className="object-cover grayscale-[20%] group-hover:transform group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000 object-center" priority />
              <div className="absolute inset-0 bg-forest/60 group-hover:bg-forest/30 transition-colors duration-1000"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col items-start z-10 text-white">
                <span className="font-sans text-[10px] tracking-widest font-bold uppercase mb-4 text-gold group-hover:text-white transition-colors">Farm-To-Table</span>
                <h2 className="font-newsreader italic text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 drop-shadow-md">
                  당신의 공간으로<br/>찾아가는 다이닝
                </h2>
                <p className="font-sans text-sm md:text-base text-white/80 font-light max-w-sm mb-8 leading-relaxed">
                  정원에서 갓 따온 허브와 시그니처 메뉴로 당신의 행사를 럭셔리하게 팜투테이블 스타일링합니다.
                </p>
                <div className="flex gap-4">
                   <button className="bg-white text-forest font-sans uppercase font-bold tracking-[0.1em] py-3 px-6 text-xs hover:bg-gold hover:text-white transition-colors">
                    메뉴 보기
                  </button>
                  <button className="border border-white/30 text-white font-sans uppercase font-bold tracking-[0.1em] py-3 px-6 text-xs hover:bg-white hover:text-forest transition-colors backdrop-blur-sm">
                    문의하기
                  </button>
                </div>
              </div>
            </div>
            
            {/* Center Absolute Badge (Desktop only) */}
            <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-32 h-32 bg-cream rounded-full items-center justify-center border-[6px] border-forest shadow-2xl">
              <div className="text-center">
                <span className="font-newsreader font-bold italic text-3xl text-forest block leading-none">D.K</span>
                <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-gold font-bold mt-1 block">Est. 2026</span>
                <button className="mt-4 flex items-center gap-1 text-[10px] text-muted hover:text-forest transition-colors font-bold uppercase tracking-tighter mx-auto">
                  <Volume2 size={12}/> Audio Guide
                </button>
              </div>
            </div>
          </section>

          <AIChatbot />

          {/* Section 2: Problem */}
          <section id="problem" className="bg-surface-high w-full py-24 md:py-32 px-4 md:px-8 border-b border-border/30">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
               <div className="lg:col-span-5 flex flex-col">
                 <span className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase font-bold mb-4">The Reality</span>
                 <h2 className="font-newsreader italic text-4xl md:text-6xl font-bold text-forest leading-tight mb-6">
                   아직도 아날로그 방식으로 행사를 준비하시나요?
                 </h2>
                 <p className="font-sans text-muted leading-relaxed text-lg mb-8 max-w-md">
                   고객님이 겪고 있는 3가지 구체적인 불편함을 드까르멜릿의 플랫폼이 솔루션 숫자와 함께 확실하게 해결해 드립니다.
                 </p>
                 <div className="relative aspect-[4/5] w-full overflow-hidden mt-auto">
                    <Image src="/venue.png" alt="Venue Interior" fill className="object-cover grayscale-[20%]" />
                    <div className="absolute inset-0 bg-forest/10 hover:bg-transparent transition-colors duration-500"></div>
                 </div>
               </div>
               
               <div className="lg:col-span-7 flex flex-col gap-8 md:gap-12 lg:pt-12">
                  <div className="bg-cream p-8 md:p-10 border-l-4 border-gold shadow-sm group hover:-translate-y-1 transition-transform">
                     <div className="font-newsreader text-gold text-5xl md:text-6xl mb-4 italic font-bold">20%</div>
                     <h3 className="font-sans font-bold text-xl md:text-2xl text-forest mb-3">불투명한 추가 비용</h3>
                     <p className="font-sans text-muted leading-relaxed">
                       웨딩홀 방문 전까지는 알 수 없던 숨겨진 옵션가 때문에 예산 수립에 어려움을 겪고 계시지는 않나요? 우리는 모든 견적을 투명하게 공개합니다.
                     </p>
                  </div>
                  
                  <div className="bg-cream p-8 md:p-10 border-l-4 border-forest shadow-sm group hover:-translate-y-1 transition-transform">
                     <div className="font-newsreader text-forest text-5xl md:text-6xl mb-4 italic font-bold">12회</div>
                     <h3 className="font-sans font-bold text-xl md:text-2xl text-forest mb-3">평균 유선 문의 횟수</h3>
                     <p className="font-sans text-muted leading-relaxed">
                       날짜 확인과 메뉴 협의를 위해 수차례 전화를 거는 번거로움을 끝내세요. 조사에 따르면 약 42%의 업체가 전화 응대에 한계를 보입니다.
                     </p>
                  </div>

                  <div className="bg-cream p-8 md:p-10 border-l-4 border-border shadow-sm group hover:-translate-y-1 transition-transform">
                     <div className="font-newsreader text-muted opacity-60 text-5xl md:text-6xl mb-4 italic font-bold">90분</div>
                     <h3 className="font-sans font-bold text-xl md:text-2xl text-forest mb-3">쫓기듯 끝나는 행사</h3>
                     <p className="font-sans text-muted leading-relaxed">
                       일반 웨딩홀의 1시간 내외 예식 시간은 귀한 하객들과 소통하기에 턱없이 부족합니다. 쫓기듯 자리를 떠나는 아쉬운 발걸음을 지워드립니다.
                     </p>
                  </div>
               </div>
            </div>
          </section>

          {/* Section 3: Services */}
          <section id="services" className="bg-cream w-full py-24 md:py-32 px-4 md:px-8 border-b border-border/30">
            <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center mb-16 md:mb-24">
               <span className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase font-bold mb-4">Luxe-Tech Solutions</span>
               <h2 className="font-newsreader italic text-4xl md:text-6xl font-bold text-forest leading-tight mb-6 max-w-3xl">
                 드까르멜릿 앱이 제공하는<br/>3가지 솔루션
               </h2>
               <p className="font-sans text-muted leading-relaxed text-lg max-w-xl">
                 수치로 증명되는 효율적인 행사 준비를 경험해 보세요.
               </p>
            </div>
            
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Service 1 */}
               <div className="flex flex-col group cursor-pointer">
                  <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 bg-surface-high">
                     <div className="absolute inset-0 bg-forest/5 z-10 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute p-6 z-20 w-full h-full flex flex-col justify-between">
                       <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                         <Search size={20} />
                       </span>
                     </div>
                     <Image src="/venue.png" alt="Quote Calculator" fill className="object-cover grayscale-[10%] group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div>
                    <span className="font-sans text-gold font-bold text-sm tracking-wider uppercase mb-2 block">Time Saved: 82%</span>
                    <h3 className="font-newsreader font-bold italic text-2xl text-forest mb-3">3초 완성 실시간 견적 계산기</h3>
                    <p className="font-sans text-muted leading-relaxed">
                      인원과 메뉴만 선택하면 부가세 포함 최종 견적을 즉시 산출하여 예산 계획 시간을 82% 혁신적으로 단축합니다.
                    </p>
                  </div>
               </div>

               {/* Service 2 */}
               <div className="flex flex-col group cursor-pointer mt-0 md:mt-12">
                  <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 bg-surface-high">
                     <div className="absolute inset-0 bg-forest/5 z-10 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute p-6 z-20 w-full h-full flex flex-col justify-between">
                       <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-forest shadow-md">
                         <Utensils size={20} />
                       </span>
                     </div>
                     <Image src="/cuisine.png" alt="Custom Catering" fill className="object-cover grayscale-[10%] group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div>
                    <span className="font-sans text-forest font-bold text-sm tracking-wider uppercase mb-2 block">Reorder Rate: 94%</span>
                    <h3 className="font-newsreader font-bold italic text-2xl text-forest mb-3">Farm-to-Table 맞춤형 케이터링</h3>
                    <p className="font-sans text-muted leading-relaxed">
                      자체 정원 식재료를 활용한 유러피안 퀴진. 기업 행사 재구매율 94%를 기록한 프리미엄 도시락 라인업도 준비되어 있습니다.
                    </p>
                  </div>
               </div>

               {/* Service 3 */}
               <div className="flex flex-col group cursor-pointer mt-0 md:mt-24">
                  <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 bg-surface-high">
                     <div className="absolute inset-0 bg-forest/5 z-10 group-hover:bg-transparent transition-colors"></div>
                     <div className="absolute p-6 z-20 w-full h-full flex flex-col justify-between">
                       <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-muted shadow-md">
                         <Users size={20} />
                       </span>
                     </div>
                     <Image src="/catering.png" alt="RSVP System" fill className="object-cover grayscale-[10%] group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div>
                    <span className="font-sans text-muted font-bold text-sm tracking-wider uppercase mb-2 block">Error Rate: 0%</span>
                    <h3 className="font-newsreader font-bold italic text-2xl text-forest mb-3">RSVP 통합 관리 시스템</h3>
                    <p className="font-sans text-muted leading-relaxed">
                      모바일 초대장 발송부터 참석 여부 실시간 집계까지 한 번에 처리하여 명단 관리 오류를 0%로 실현합니다.
                    </p>
                  </div>
               </div>
            </div>
          </section>

          {/* Section 4: Lookbook (Photo Gallery) */}
          <section id="gallery">
            <PhotoGallery />
          </section>

          {/* Section: Booking Calendar */}
          <section id="booking">
             <CalcomBooking />
          </section>

          {/* Section 4: Testimonials */}
          <section id="testimonials" className="bg-forest text-cream w-full py-24 md:py-32 px-4 md:px-8">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
               <div>
                 <span className="font-sans text-[10px] tracking-[0.2em] text-gold uppercase font-bold mb-4 block">Proven Experience</span>
                 <h2 className="font-newsreader italic text-4xl md:text-6xl font-bold leading-tight mb-6">
                   이미 경험한 고객들의 생생한 데이터
                 </h2>
                 <p className="font-sans text-cream/70 leading-relaxed text-lg max-w-sm">
                   드까르멜릿 서비스를 통해 만족스러운 결과를 얻은 고객들의 증언입니다.
                 </p>
               </div>
               
               <div className="flex flex-col gap-12">
                 <div className="flex flex-col">
                    <div className="flex text-gold mb-4">
                      ★★★★★
                    </div>
                    <h3 className="font-newsreader italic text-3xl mb-4 font-bold">"300분의 여유가 만든 최고의 결혼식"</h3>
                    <p className="font-newsreader italic text-xl md:text-2xl font-light leading-relaxed mb-6">
                      "일반 웨딩홀보다 5배 긴 예식 시간 덕분에 하객 한 분 한 분과 눈을 맞출 수 있었어요. 앱으로 잔여 타임을 실시간 확인하고 예약해 골든 타임을 선점했습니다."
                    </p>
                    <div className="flex justify-between items-end border-b border-cream/20 pb-4">
                      <div>
                        <span className="block font-sans font-bold text-lg">김OO님</span>
                        <span className="block font-sans text-sm text-cream/60">예비신부</span>
                      </div>
                      <div className="text-right">
                        <span className="block font-sans text-gold font-bold text-xs tracking-widest uppercase mb-1">Result</span>
                        <span className="block font-sans text-sm">하객 만족도(CSAT) 98점 기록</span>
                      </div>
                    </div>
                 </div>

                 <div className="flex flex-col">
                    <div className="flex text-gold mb-4">
                      ★★★★★
                    </div>
                    <h3 className="font-newsreader italic text-3xl mb-4 font-bold">"기업 행사의 업무 효율이 달라졌습니다"</h3>
                    <p className="font-newsreader italic text-xl md:text-2xl font-light leading-relaxed mb-6">
                      "엑셀로 관리하던 명단을 앱의 RSVP 기능으로 대체했더니 업무 시간이 15시간 이상 절약됐습니다. 특히 1인당 3만 원대 스테이크 도시락의 만족도가 매우 높았습니다."
                    </p>
                    <div className="flex justify-between items-end border-b border-cream/20 pb-4">
                      <div>
                        <span className="block font-sans font-bold text-lg">박OO 팀장</span>
                        <span className="block font-sans text-sm text-cream/60">IT 기업</span>
                      </div>
                      <div className="text-right">
                        <span className="block font-sans text-gold font-bold text-xs tracking-widest uppercase mb-1">Result</span>
                        <span className="block font-sans text-sm">행사 준비 리소스 75% 감소</span>
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          </section>

          {/* Section 5: CTA */}
          <section className="bg-surface-high w-full py-32 px-4 md:px-8 border-t border-border/30">
            <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center text-center">
              <span className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase font-bold mb-6 block">Ready to start?</span>
              <h2 className="font-newsreader italic text-5xl md:text-7xl font-bold text-forest leading-tight mb-6">
                지금 바로 드까르멜릿의<br/>품격을 경험하세요
              </h2>
              <p className="font-sans font-bold text-xl md:text-2xl text-gold mb-6">복잡한 절차 없이 1분 만에 시작하는 스마트 플래닝</p>
              <p className="font-sans text-muted leading-relaxed text-lg max-w-2xl mb-12">
                지금 앱을 설치하시면 드까르멜릿의 모든 기능을 무료로 체험하며 실시간 견적과 상담 서비스를 무제한으로 이용하실 수 있습니다. 당신의 행사를 숫자로 증명되는 완벽한 순간으로 만드세요.
              </p>
              
              <button className="bg-forest text-white font-sans uppercase font-bold tracking-[0.1em] py-5 px-8 md:px-10 flex items-center gap-4 hover:bg-gold hover:text-white transition-all group md:text-lg shadow-xl shadow-forest/10 hover:shadow-gold/20 rounded-none w-full md:w-auto justify-center">
                 무료 체험 시작하고 첫 예약 혜택받기
                 <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-high border-t border-border/50 py-16 px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
          <div>
            <div className="font-newsreader text-2xl italic mb-6 font-bold text-forest">DE KARMELIET</div>
            <p className="font-sans text-[10px] uppercase tracking-[0.1em] text-muted leading-loose font-bold">
               THE TECHNICAL EDITORIAL OF <br/>
               HIGH-END HOSPITALITY.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-forest">NAVIGATION</span>
            <nav className="flex flex-col gap-3">
              <a className="font-sans text-xs uppercase tracking-[0.1em] text-muted hover:text-forest transition-colors font-bold" href="#">INSTAGRAM</a>
              <a className="font-sans text-xs uppercase tracking-[0.1em] text-muted hover:text-forest transition-colors font-bold" href="#">BLOG</a>
              <a className="font-sans text-xs uppercase tracking-[0.1em] text-muted hover:text-forest transition-colors font-bold" href="#">CONTACT</a>
              <a className="font-sans text-xs uppercase tracking-[0.1em] text-muted hover:text-forest transition-colors font-bold" href="#">PRIVACY POLICY</a>
            </nav>
          </div>
          <div className="flex flex-col justify-between items-start md:items-end text-left md:text-right">
            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-muted font-bold mb-12 md:mb-0">© 2026 DE KARMELIET. ALL RIGHTS RESERVED.</span>
            <div>
              <p className="font-sans text-[10px] text-forest font-bold tracking-widest block">37° 33' 59" N / 126° 58' 41" E</p>
              <p className="font-sans text-[10px] text-muted uppercase tracking-widest mt-2 font-bold block">SEOUL, KR</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
