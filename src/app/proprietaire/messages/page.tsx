// src/app/proprietaire/messages/page.tsx
'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Phone,
  Mail,
  DoorClosed,
  CheckCheck,
  User
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockConversations, mockMessages, mockTenants } from '@/lib/mock-data';
import { MessageItem } from '@/types';

export default function ProprietaireMessagesPage() {
  const [selectedConvId, setSelectedConvId] = useState<string>(mockConversations[0].id);
  const [messages, setMessages] = useState<MessageItem[]>(mockMessages);
  const [inputContent, setInputContent] = useState('');

  const activeConversation = mockConversations.find((c) => c.id === selectedConvId) || mockConversations[0];
  const activeTenant = mockTenants.find((t) => t.id === activeConversation.tenant_id);

  // Messages de la conversation active
  const conversationMessages = messages.filter((m) => m.conversation_id === selectedConvId);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputContent.trim()) return;

    const newMessage: MessageItem = {
      id: `msg-${Date.now()}`,
      conversation_id: selectedConvId,
      sender_id: 'usr-owner-1',
      sender_name: 'Jean Dupont (Bailleur)',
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
          Messagerie Bailleurs & Locataires
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Échangez en direct avec vos résidents en toute traçabilité.
        </p>
      </div>

      {/* Interface Messagerie 2 colonnes */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden h-[620px] grid grid-cols-1 md:grid-cols-3">
        {/* Colonne Gauche : Liste des conversations */}
        <div className="border-r border-slate-100 flex flex-col h-full bg-slate-50/50">
          <div className="p-4 border-b border-slate-100 font-bold text-xs text-slate-500 uppercase tracking-wider">
            Conversations en cours ({mockConversations.length})
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {mockConversations.map((conv) => {
              const tenant = mockTenants.find((t) => t.id === conv.tenant_id);
              const isSelected = selectedConvId === conv.id;

              return (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConvId(conv.id)}
                  className={`w-full p-4 text-left transition-colors cursor-pointer flex items-start gap-3 ${
                    isSelected ? 'bg-white shadow-xs border-l-4 border-blue-600' : 'hover:bg-slate-100/60'
                  }`}
                >
                  <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                    {tenant ? tenant.first_name[0] + tenant.last_name[0] : 'LOC'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {tenant ? `${tenant.first_name} ${tenant.last_name}` : 'Locataire'}
                      </h4>
                      {conv.unread_count && conv.unread_count > 0 ? (
                        <span className="h-4 px-1.5 rounded-full bg-blue-600 text-white font-bold text-[10px]">
                          {conv.unread_count}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-[11px] text-slate-600 font-medium truncate mt-0.5">
                      {conv.subject}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-1">
                      {conv.last_message}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Colonne Droite : Fil de discussion */}
        <div className="md:col-span-2 flex flex-col h-full bg-white">
          {/* Header Conversation */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                {activeTenant ? activeTenant.first_name[0] + activeTenant.last_name[0] : 'LT'}
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  {activeTenant ? `${activeTenant.first_name} ${activeTenant.last_name}` : 'Locataire'}
                </h3>
                <span className="text-xs text-slate-400">
                  {activeConversation.subject}
                </span>
              </div>
            </div>

            {activeTenant && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="hidden sm:inline">{activeTenant.phone}</span>
              </div>
            )}
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30">
            {conversationMessages.map((msg) => {
              const isOwner = msg.sender_id === 'usr-owner-1';

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isOwner ? 'items-end' : 'items-start'}`}
                >
                  <div className="text-[10px] text-slate-400 mb-1 px-1">
                    {msg.sender_name || (isOwner ? 'Vous' : 'Locataire')}
                  </div>
                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isOwner
                        ? 'bg-blue-600 text-white rounded-br-xs shadow-sm'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-xs'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                    <CheckCheck className="h-3 w-3 text-blue-500" />
                    <span>Envoyé</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Formulaire Envoi */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 flex items-center gap-2">
            <Input
              placeholder="Écrire un message à ce locataire..."
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              className="text-xs h-10"
            />
            <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white h-10 px-4 shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
