// src/app/locataire/messages/page.tsx
'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Building2,
  Phone,
  Mail,
  CheckCheck
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockMessages } from '@/lib/mock-data';
import { MessageItem } from '@/types';

export default function LocataireMessagesPage() {
  const [messages, setMessages] = useState<MessageItem[]>(mockMessages);
  const [inputContent, setInputContent] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputContent.trim()) return;

    const newMessage: MessageItem = {
      id: `msg-${Date.now()}`,
      conversation_id: 'conv-1',
      sender_id: 'usr-tenant-1',
      sender_name: 'Sophie Martin',
      content: inputContent.trim(),
      is_read: true,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputContent('');
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Messagerie avec le Bailleur
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Échangez directement avec votre gestionnaire d'immeuble en toute transparence.
        </p>
      </div>

      {/* Conteneur Chat */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden h-[580px] flex flex-col max-w-4xl mx-auto">
        {/* Header Chat */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
              JD
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">M. Jean Dupont (Bailleur)</h3>
              <span className="text-xs text-slate-500">
                Cabinet Horizon Immobilier • Porte 01
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="hidden sm:inline">06 12 34 56 78</span>
          </div>
        </div>

        {/* Fil des messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30">
          {messages.map((msg) => {
            const isMe = msg.sender_id === 'usr-tenant-1';

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="text-[10px] text-slate-400 mb-1 px-1">
                  {isMe ? 'Vous' : 'Jean Dupont (Bailleur)'}
                </div>
                <div
                  className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? 'bg-emerald-600 text-white rounded-br-xs shadow-sm'
                      : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-xs'
                  }`}
                >
                  {msg.content}
                </div>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                  <CheckCheck className="h-3 w-3 text-emerald-500" />
                  <span>Envoyé</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input envoi */}
        <form onSubmit={handleSend} className="p-3 border-t border-slate-100 flex items-center gap-2 bg-white">
          <Input
            placeholder="Écrire un message à votre bailleur..."
            value={inputContent}
            onChange={(e) => setInputContent(e.target.value)}
            className="text-xs h-10"
          />
          <Button type="submit" size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white h-10 px-4 shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
