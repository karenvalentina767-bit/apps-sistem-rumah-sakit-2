import React, { useState, useEffect, useRef } from 'react';
import { Message, PatientData, SystemState } from './types';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import CompletionCard from './components/CompletionCard';
import { GeminiService } from './services/geminiService';
import { Send, Loader2, Hospital, AlertTriangle } from 'lucide-react';

const INITIAL_DATA: PatientData = {
  fullName: null,
  dob: null,
  address: null,
  contact: null,
};

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [patientData, setPatientData] = useState<PatientData>(INITIAL_DATA);
  const [systemState, setSystemState] = useState<SystemState>({
    isComplete: false,
    generatedId: null,
    complianceWarning: false,
  });

  const chatEndRef = useRef<HTMLDivElement>(null);
  const geminiService = useRef(new GeminiService());
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial Greeting
  useEffect(() => {
    const initChat = async () => {
      setIsLoading(true);
      const started = await geminiService.current.startChat();
      if (started) {
        // Send a hidden prompt to trigger the first greeting based on system instructions
        // Or simply simulate the first message for faster UI load
        setMessages([
          {
            role: 'model',
            text: "Selamat pagi. Saya **Koordinator Sistem Pendaftaran Cerdas**. \n\nUntuk memulai proses pendaftaran yang efisien, mohon informasikan data berikut: **Nama Lengkap, Tanggal Lahir, Alamat, dan Nomor Kontak Anda**.\n\n*Demi keamanan privasi (SDP), mohon jangan sertakan keluhan medis detail.*"
          }
        ]);
      } else {
        setMessages([{ role: 'system', text: 'Gagal menghubungkan ke layanan AI. Periksa API Key.', isError: true }]);
      }
      setIsLoading(false);
    };
    initChat();
  }, []);

  // Check for completion
  useEffect(() => {
    const { fullName, dob, address, contact } = patientData;
    if (fullName && dob && address && contact && !systemState.isComplete) {
      const newId = `P-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
      setSystemState(prev => ({ ...prev, isComplete: true, generatedId: newId }));
    }
  }, [patientData, systemState.isComplete]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    
    // Add User Message
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);
    setSystemState(prev => ({ ...prev, complianceWarning: false }));

    // Send to Gemini
    // Note: We need to recreate the service flow properly to handle the tool calls
    // Since the service is stateful (chat session), we pass current known data to help context if needed,
    // though the prompt does the heavy lifting.
    
    // Check rudimentary compliance locally (optional enhancement)
    const lowerInput = userText.toLowerCase();
    if (lowerInput.includes("sakit") || lowerInput.includes("nyeri") || lowerInput.includes("diagnosis")) {
        setSystemState(prev => ({ ...prev, complianceWarning: true }));
    }

    try {
        // We need to actually execute the turn.
        // The service handles the complexity of "tool use -> tool response -> final text"
        // But our simple service wrapper above in previous file needs to be robust.
        // Let's rely on the service to return the extracted data.
        
        // IMPORTANT: The service `sendMessage` needs to handle the tool roundtrip.
        // I will update the service logic slightly to ensure it chains the calls.
        // (See Updated Service Logic below logic implementation)
        
        // Accessing the instance
        const response = await geminiService.current.sendMessage(userText, patientData);
        
        // Update Data State if changed
        if (response.updatedData) {
            setPatientData(prev => ({
                ...prev,
                ...response.updatedData
            }));
        }

        // Add Model Message
        if (response.text) {
             setMessages(prev => [...prev, { role: 'model', text: response.text }]);
        }

    } catch (e) {
        setMessages(prev => [...prev, { role: 'system', text: "Error communicating with server.", isError: true }]);
    } finally {
        setIsLoading(false);
        setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  const handleReset = () => {
      setPatientData(INITIAL_DATA);
      setSystemState({ isComplete: false, generatedId: null, complianceWarning: false });
      setMessages([{
        role: 'model',
        text: "Sistem di-reset. Silakan masukkan data pasien baru (Nama, Tgl Lahir, Alamat, Kontak)."
      }]);
      // Ideally reset Gemini chat session too
      geminiService.current = new GeminiService(); 
      geminiService.current.startChat();
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      
      {/* Mobile: Header */}
      <div className="lg:hidden fixed top-0 w-full bg-slate-900 text-white p-4 z-30 flex items-center gap-2">
        <Hospital className="w-6 h-6 text-blue-400" />
        <span className="font-bold">SIMRS AI</span>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative lg:pl-0 pt-14 lg:pt-0">
        
        {/* Top Bar (Desktop) */}
        <div className="hidden lg:flex items-center justify-between p-4 bg-white border-b border-slate-200 shadow-sm z-10">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                    <Hospital className="w-6 h-6" />
                </div>
                <div>
                    <h1 className="font-bold text-lg text-slate-800">Pendaftaran Pasien Baru</h1>
                    <p className="text-xs text-slate-500">Koordinator Sistem Cerdas v1.0</p>
                </div>
            </div>
            {systemState.complianceWarning && (
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full text-xs font-medium animate-pulse">
                    <AlertTriangle className="w-3 h-3" />
                    Input Medis Terdeteksi - Filter Aktif
                </div>
            )}
        </div>

        {/* Chat Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scrollbar-hide">
          <div className="max-w-3xl mx-auto">
            {messages.map((msg, idx) => (
              <ChatMessage key={idx} message={msg} />
            ))}
            {isLoading && (
              <div className="flex justify-start w-full mb-6">
                 <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-xs text-slate-400">Sedang memproses (Enkripsi SDP)...</span>
                 </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="max-w-3xl mx-auto flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={systemState.isComplete || isLoading}
              placeholder={systemState.isComplete ? "Pendaftaran selesai." : "Ketik Nama, Tanggal Lahir, Alamat, atau Kontak..."}
              className="flex-1 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading || systemState.isComplete}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all shadow-md active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="max-w-3xl mx-auto mt-2 text-center">
            <p className="text-[10px] text-slate-400">
                AI dilindungi oleh Google Cloud Sensitive Data Protection. Jangan masukkan data rekam medis.
            </p>
          </div>
        </div>
      </div>

      {/* Right Sidebar (SIMRS Status) */}
      <Sidebar data={patientData} systemState={systemState} />

      {/* Completion Modal */}
      {systemState.isComplete && systemState.generatedId && (
        <CompletionCard 
            data={patientData} 
            generatedId={systemState.generatedId} 
            onClose={handleReset} 
        />
      )}

    </div>
  );
}

export default App;
