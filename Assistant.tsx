import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { askLogisticsAssistant } from '../services/geminiService';

const Assistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    {role: 'ai', text: 'Hello! I am your Logistics Intelligence Assistant. Ask me about current freight rates, supply chain trends, or port news.'}
  ]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const newMessages = [...messages, { role: 'user' as const, text: query }];
    setMessages(newMessages);
    setQuery('');
    setLoading(true);

    const response = await askLogisticsAssistant(query);
    setMessages([...newMessages, { role: 'ai', text: response }]);
    setLoading(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-brand-600 text-white p-4 rounded-full shadow-lg hover:bg-brand-700 transition-all z-50 flex items-center gap-2"
      >
        <Bot size={24} />
        <span className="font-bold hidden md:inline">Ask AI Analyst</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 md:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden animate-fade-in-up" style={{maxHeight: '500px'}}>
      <div className="bg-brand-900 p-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-2">
          <Bot size={20} className="text-brand-accent" />
          <h3 className="font-bold text-sm">LogiNews AI Analyst</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="hover:text-brand-accent"><X size={18} /></button>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-3 h-80">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm ${msg.role === 'user' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-white border border-slate-200 p-3 rounded-lg">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                </div>
             </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-3 border-t border-slate-100 bg-white flex gap-2">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about logistics..."
          className="flex-1 border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
        />
        <button type="submit" disabled={loading} className="bg-brand-600 text-white p-2 rounded hover:bg-brand-700 disabled:opacity-50">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default Assistant;