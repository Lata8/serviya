/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, User, MessageSquare, Sparkles } from 'lucide-react';
import { Message, UserRole } from '../types';

interface ChatProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  role: UserRole;
  interlocutorName: string;
}

export default function Chat({ messages, onSendMessage, role, interlocutorName }: ChatProps) {
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    onSendMessage(inputText.trim());
    setInputText('');
  };

  // Scroll to bottom when messages list changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[75vh] overflow-hidden pb-16 md:pb-0">
      {/* CHAT HEADER */}
      <div className="bg-sky-500 p-4 md:p-5 text-white flex items-center justify-between shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold text-lg text-white">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm md:text-base leading-tight">
              {interlocutorName}
            </h2>
            <span className="text-[10px] text-sky-100 font-semibold tracking-wider uppercase px-1.5 py-0.5 bg-white/10 rounded mt-0.5 inline-block">
              {role === 'CLIENT' ? 'Profesional' : 'Cliente'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-sky-100 font-medium">
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
          <span>Activo</span>
        </div>
      </div>

      {/* MESSAGES AREA */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
            <MessageSquare className="w-12 h-12 text-slate-300" />
            <p className="font-semibold text-slate-600 text-sm">No hay mensajes anteriores</p>
            <p className="text-xs text-slate-400 max-w-xs">
              Escribe un mensaje para iniciar la conversación con {interlocutorName}.
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.senderRole === role;

            return (
              <motion.div
                key={msg.id || index}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.2 }}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] p-3.5 rounded-2xl shadow-sm text-sm leading-relaxed relative ${
                    isMe
                      ? 'bg-sky-500 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                  }`}
                >
                  <p className="font-bold text-[9px] uppercase tracking-wider mb-1 opacity-70">
                    {isMe ? 'Tú' : msg.senderName}
                  </p>
                  <p>{msg.text}</p>
                  <span
                    className={`text-[9px] block text-right mt-1.5 font-semibold opacity-60`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      {/* INPUT FORM AREA */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-white border-t border-slate-100 flex gap-2 items-center shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1 bg-slate-50 border border-slate-200 focus:border-sky-300 focus:ring-0 rounded-2xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className="bg-sky-500 hover:bg-sky-600 active:bg-sky-700 text-white p-3 rounded-2xl transition-all shadow-md shadow-sky-500/10 disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
