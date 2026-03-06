
import React, { useState, useRef, useEffect } from 'react';
import { Send, Camera, Sparkles, MapPin, Target } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

interface EcoTraceAIProps {
  onMapControl: (action: string) => void;
  onSpeciesIdentified: (species: any) => void;
}

export const EcoTraceAI: React.FC<EcoTraceAIProps> = ({ onMapControl, onSpeciesIdentified }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I am EcoTrace AI. How can I assist with your restoration efforts in the Nilgiris today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: "You are EcoTrace AI Advisor for Nilgiris Restoration. Respond clearly and factually. If user mentions location, suggest mapping it.",
        },
      });

      const responseText = response.text || "Synchronizing data...";
      if (userText.toLowerCase().includes('zoom') || responseText.toLowerCase().includes('nh181')) {
        onMapControl(userText);
      }
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sensor sync failed. Please retry." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`text-[10px] font-black uppercase mb-1 tracking-tighter ${msg.role === 'user' ? 'text-slate-400' : 'text-emerald-600 flex items-center gap-1'}`}>
              {msg.role === 'user' ? 'Field Agent' : <><Target size={10} /> EcoTrace AI</>}
            </div>
            <div className={`p-4 rounded-2xl text-[13px] leading-relaxed shadow-sm border ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white border-slate-900 rounded-tr-none' 
                : 'bg-slate-50 text-slate-700 border-slate-100 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex flex-col items-start animate-pulse">
            <div className="text-[10px] font-black uppercase mb-1 text-slate-300">EcoTrace AI</div>
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none w-2/3 h-12"></div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 border-t border-slate-100 space-y-3 bg-white">
        <div className="flex gap-2">
            <button className="p-2.5 rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-200 transition-colors">
                <Camera size={18} />
            </button>
            <div className="flex-1 relative">
              <input 
                className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-4 pr-12 text-sm focus:ring-2 focus:ring-emerald-500/20 outline-none placeholder:text-slate-400"
                placeholder="Ask about restoration methods..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-600 p-1.5 hover:bg-emerald-50 rounded-lg"
              >
                <Send size={18} />
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};
