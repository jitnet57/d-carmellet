"use client";

import { useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "안녕하세요! 드 까르멜릿 AI 컨시어지입니다. 스몰웨딩이나 프리미엄 케이터링에 대해 궁금한 점을 물어보세요." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.answer }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "죄송합니다. 통신 중 오류가 발생했습니다." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-forest text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:scale-110 transition-transform"
      >
        <MessageSquare size={24} />
      </button>

      {isOpen && (
        <div className="fixed bottom-28 right-8 w-80 md:w-96 h-[500px] bg-white border border-forest/10 shadow-2xl z-50 flex flex-col rounded-lg overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-forest p-4 text-white flex justify-between items-center">
            <span className="font-newsreader italic text-lg">AI Concierge</span>
            <button onClick={() => setIsOpen(false)}><X size={20}/></button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-cream/30">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm ${m.role === "user" ? "bg-forest text-white" : "bg-white border border-forest/5 text-forest"}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && <div className="text-xs text-muted animate-pulse">AI가 답변을 작성 중입니다...</div>}
          </div>

          <div className="p-4 border-t border-forest/5 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="메시지를 입력하세요..."
              className="flex-1 bg-surface-high px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gold"
            />
            <button onClick={handleSend} className="text-forest hover:text-gold transition-colors">
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
