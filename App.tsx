
import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './components/ChatMessage';
import { Message, Role } from './types';
import { chatWithGemini } from './services/geminiService';
import { LIBRARY_DATA } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Selamat datang di AgriPustaka! Saya asisten virtual Anda. Saya bisa membantu Anda mencari jurnal pertanian, statistik produksi, repositori penelitian, hingga info keanggotaan. Apa yang ingin Anda cari hari ini?',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const history = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const responseText = await chatWithGemini(input, history);

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "Cari jurnal padi",
    "Akses Scopus",
    "Statistik Pertanian",
    "Buku SNI Bibit",
    "Jam Operasional"
  ];

  return (
    <div className="flex h-screen bg-emerald-50/30 overflow-hidden text-slate-800">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-80 bg-white border-r border-emerald-100">
        <div className="p-6 border-b border-emerald-50 flex items-center space-x-3 bg-emerald-600">
          <div className="bg-white/20 p-2 rounded-lg text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white">AgriPustaka</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <h3 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-3">Koleksi Unggulan</h3>
            <nav className="space-y-1">
              {['Repositori Balitbangtan', 'Statistik BPS Tani', 'Jurnal AGRIS/FAO', 'Standar Mutu SNI'].map((item) => (
                <button 
                  key={item}
                  onClick={() => setInput(`Informasi tentang ${item}`)}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 transition-colors flex items-center justify-between group"
                >
                  {item}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </button>
              ))}
            </nav>
          </div>

          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
            <h4 className="text-xs font-bold text-emerald-800 mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 11-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM11 2a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0V6h-1a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Info Tani Hari Ini
            </h4>
            <p className="text-[11px] text-emerald-700 leading-relaxed">
              Ditemukan 15 jurnal baru mengenai mitigasi El Nino untuk tanaman pangan. Cek di E-Resources!
            </p>
          </div>
        </div>

        <div className="p-6 border-t border-emerald-50 bg-emerald-50/20">
          <p className="text-[10px] text-emerald-600 font-semibold mb-1 uppercase tracking-tighter">Mitra Informasi:</p>
          <div className="flex space-x-2 grayscale opacity-60">
             <div className="w-6 h-6 bg-slate-400 rounded-sm"></div>
             <div className="w-6 h-6 bg-slate-400 rounded-sm"></div>
             <div className="w-6 h-6 bg-slate-400 rounded-sm"></div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-white shadow-2xl">
        {/* Header */}
        <header className="px-6 py-4 border-b border-emerald-100 flex items-center justify-between bg-white z-10">
          <div className="flex items-center space-x-3">
            <div className="lg:hidden bg-emerald-600 p-2 rounded-lg text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">AgriPustaka Assistant</h2>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                <span className="text-xs text-emerald-600 font-medium">Layanan Literatur Pertanian</span>
              </div>
            </div>
          </div>
          <button className="flex items-center space-x-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold hover:bg-emerald-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Masuk Pemustaka</span>
          </button>
        </header>

        {/* Message List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 scroll-smooth bg-emerald-50/10">
          <div className="max-w-4xl mx-auto">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isLoading && (
              <div className="flex justify-start mb-6">
                <div className="bg-white border border-emerald-100 rounded-2xl px-5 py-3 shadow-sm flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-6 border-t border-emerald-100 bg-white">
          <div className="max-w-4xl mx-auto">
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 mb-4">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => setInput(q)}
                  className="px-4 py-1.5 bg-white hover:bg-emerald-50 border border-emerald-200 hover:border-emerald-300 text-xs font-medium text-emerald-700 rounded-full transition-all"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="relative flex items-end bg-emerald-50/50 border border-emerald-200 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-100 focus-within:border-emerald-400 transition-all p-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Tanyakan literatur pertanian..."
                rows={1}
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-3 resize-none max-h-32 text-slate-700"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`p-2 rounded-xl transition-all ${
                  input.trim() && !isLoading
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
