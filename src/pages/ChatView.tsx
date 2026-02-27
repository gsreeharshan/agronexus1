import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, User, Search, MoreVertical, Check, X as CloseIcon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const ChatView: React.FC = () => {
  const { chats, sendMessage, userProfile, updateChatStatus } = useAppContext();
  const [activeSessionId, setActiveSessionId] = useState<string | null>(chats[0]?.id || null);
  const [inputText, setInputText] = useState('');

  const activeSession = chats.find(c => c.id === activeSessionId);

  const canManageRequest = userProfile && (
    userProfile.role === 'machinery-owner' || 
    userProfile.role === 'land-owner' || 
    userProfile.role === 'recruiter'
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeSessionId) return;
    sendMessage(activeSessionId, inputText);
    setInputText('');
  };

  const handleStatusUpdate = (status: 'accepted' | 'declined') => {
    if (!activeSessionId) return;
    updateChatStatus(activeSessionId, status);
  };

  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen grain-overlay">
      <div className="max-w-6xl mx-auto px-6 h-[700px]">
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-forest/5 overflow-hidden flex h-full">
          {/* Sidebar */}
          <div className="w-full md:w-80 border-r border-forest/5 flex flex-col">
            <div className="p-8 border-b border-forest/5">
              <h2 className="text-2xl font-display text-forest mb-6">Messages</h2>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-forest/30" />
                <input 
                  type="text" 
                  placeholder="Search chats..."
                  className="w-full bg-forest/5 border border-forest/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-amber transition-all"
                />
              </div>
            </div>

            <div className="flex-grow overflow-y-auto">
              {chats.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-forest/40 text-sm">No conversations yet</p>
                </div>
              ) : (
                chats.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setActiveSessionId(chat.id)}
                    className={`w-full p-6 flex items-center gap-4 transition-all hover:bg-forest/5 border-b border-forest/5 ${activeSessionId === chat.id ? 'bg-forest/5 border-r-4 border-r-amber' : ''}`}
                  >
                    <div className="w-12 h-12 bg-forest/10 rounded-full flex items-center justify-center shrink-0 overflow-hidden">
                      {chat.participantAvatar ? (
                        <img src={chat.participantAvatar} alt={chat.participantName} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-6 h-6 text-forest/40" />
                      )}
                    </div>
                    <div className="text-left overflow-hidden">
                      <h3 className="font-bold text-forest truncate">{chat.participantName}</h3>
                      <p className="text-xs text-forest/40 truncate">{chat.lastMessage}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Chat Window */}
          <div className="hidden md:flex flex-grow flex-col bg-forest/5">
            {activeSession ? (
              <>
                {/* Header */}
                <div className="p-6 bg-white border-b border-forest/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-forest/10 rounded-full flex items-center justify-center overflow-hidden">
                      {activeSession.participantAvatar ? (
                        <img src={activeSession.participantAvatar} alt={activeSession.participantName} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-5 h-5 text-forest/40" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-forest">{activeSession.participantName}</h3>
                      <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeSession.isRequest && activeSession.requestStatus === 'pending' && canManageRequest && (
                      <div className="flex items-center gap-2 mr-4">
                        <button 
                          onClick={() => handleStatusUpdate('accepted')}
                          className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
                        >
                          <Check className="w-3 h-3" /> Accept
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate('declined')}
                          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
                        >
                          <CloseIcon className="w-3 h-3" /> Decline
                        </button>
                      </div>
                    )}
                    {activeSession.isRequest && activeSession.requestStatus !== 'pending' && (
                      <span className={`mr-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${activeSession.requestStatus === 'accepted' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        Request {activeSession.requestStatus}
                      </span>
                    )}
                    <button className="p-2 hover:bg-forest/5 rounded-full transition-colors">
                      <MoreVertical className="w-5 h-5 text-forest/40" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-grow overflow-y-auto p-8 space-y-6">
                  {activeSession.messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                        <MessageCircle className="w-8 h-8 text-amber" />
                      </div>
                      <p className="text-forest/40 text-sm">Start your conversation with {activeSession.participantName}</p>
                    </div>
                  ) : (
                    activeSession.messages.map((msg) => (
                      <div key={msg.id} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] p-4 rounded-2xl shadow-sm ${msg.senderId === 'me' ? 'bg-forest text-white rounded-tr-none' : 'bg-white text-forest rounded-tl-none'}`}>
                          <p className="text-sm leading-relaxed">{msg.text}</p>
                          <p className={`text-[10px] mt-2 ${msg.senderId === 'me' ? 'text-white/40' : 'text-forest/40'}`}>{msg.timestamp}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Input */}
                <div className="p-6 bg-white border-t border-forest/5">
                  <form onSubmit={handleSend} className="flex gap-4">
                    <input 
                      type="text" 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-grow bg-forest/5 border border-forest/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-amber transition-all"
                    />
                    <button 
                      type="submit"
                      className="w-14 h-14 bg-forest text-white rounded-2xl flex items-center justify-center hover:bg-amber hover:text-forest transition-all duration-300 shadow-lg"
                    >
                      <Send className="w-6 h-6" />
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-sm">
                  <MessageCircle className="w-12 h-12 text-forest/10" />
                </div>
                <h3 className="text-2xl font-display text-forest mb-4">Your Inbox</h3>
                <p className="text-forest/60 max-w-sm">Select a conversation from the sidebar to start chatting with buyers and sellers.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
