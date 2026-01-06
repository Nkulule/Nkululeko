
import React, { useState, useEffect, useRef } from 'react';
import { getFinancialAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

interface GeminiAdvisorProps {
  currentTotal: number;
  target: number;
}

const GeminiAdvisor: React.FC<GeminiAdvisorProps> = ({ currentTotal, target }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    const fetchInitialTip = async () => {
      setLoading(true);
      const tip = await getFinancialAdvice(currentTotal, target, 30, []);
      setMessages([{ role: 'model', text: tip }]);
      setLoading(false);
    };
    fetchInitialTip();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    const aiResponse = await getFinancialAdvice(currentTotal, target, 30, newMessages);
    setMessages([...newMessages, { role: 'model', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="bg-emerald-900 rounded-2xl shadow-xl overflow-hidden text-white flex flex-col h-[500px]">
      <div className="p-4 bg-emerald-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="p-2 bg-emerald-700 rounded-lg">✨</span>
          <h3 className="font-bold text-emerald-50">Holiday Savings Advisor</h3>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Powered by Gemini</span>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-grow p-4 overflow-y-auto space-y-4 scrollbar-hide"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              m.role === 'user' ? 'bg-emerald-600' : 'bg-emerald-800/50 border border-emerald-700'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-emerald-800/50 p-3 rounded-2xl text-xs animate-pulse">
              Generating festive insights...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-emerald-950/50">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask for saving tips..."
            className="flex-grow bg-emerald-800 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500 outline-none placeholder-emerald-400"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-emerald-500 hover:bg-emerald-400 p-2 rounded-xl transition disabled:opacity-50"
          >
            🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeminiAdvisor;
