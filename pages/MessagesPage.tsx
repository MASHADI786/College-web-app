
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { UserProfile, Conversation, Message } from '../App';
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon } from '../components/icons/Icons';

interface MessagesPageProps {
  currentUser: UserProfile;
  chatData: Conversation[];
  unreadCounts: Record<string, Record<string, number>>;
  onSendMessage: (conversationId: string, text: string) => void;
  onMarkAsRead: (conversationId: string) => void;
}

const MessagesPage: React.FC<MessagesPageProps> = ({ currentUser, chatData, unreadCounts, onSendMessage, onMarkAsRead }) => {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const conversations = useMemo(() => {
    return chatData
      .sort((a, b) => {
        const lastMsgA = a.messages[a.messages.length - 1];
        const lastMsgB = b.messages[b.messages.length - 1];
        if (!lastMsgA || !lastMsgB) return 0;
        return new Date(lastMsgB.timestamp).getTime() - new Date(lastMsgA.timestamp).getTime();
      });
  }, [chatData]);

  useEffect(() => {
    if (conversations.length > 0 && !selectedConversationId) {
        const firstConvId = conversations[0].id;
        setSelectedConversationId(firstConvId);
        onMarkAsRead(firstConvId);
    }
  }, [conversations, selectedConversationId, onMarkAsRead]);
  
  const selectedConversation = useMemo(() => {
    return conversations.find(c => c.id === selectedConversationId);
  }, [conversations, selectedConversationId]);

  const otherParticipant = useMemo(() => {
      if (!selectedConversation) return null;
      return selectedConversation.participants.find(p => p.id !== currentUser.id) || null;
  }, [selectedConversation, currentUser.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConversation?.messages]);

  const handleSelectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
    onMarkAsRead(conversationId);
  };
  
  const handleSendMessage = (e: React.FormEvent) => {
      e.preventDefault();
      if (newMessage.trim() && selectedConversationId) {
          onSendMessage(selectedConversationId, newMessage.trim());
          setNewMessage('');
      }
  };
  
  const formatTimestamp = (isoString: string) => {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full -m-8 bg-white dark:bg-slate-900">
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar with conversations */}
        <aside className="w-full md:w-1/3 lg:w-1/4 bg-slate-50 dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col">
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <h1 className="text-xl font-bold text-black dark:text-slate-100">Messages</h1>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map(conv => {
              const otherP = conv.participants.find(p => p.id !== currentUser.id);
              const lastMsg = conv.messages[conv.messages.length - 1];
              const unreadCount = unreadCounts[conv.id]?.[currentUser.id] || 0;
              const isActive = conv.id === selectedConversationId;

              if (!otherP || !lastMsg) return null;

              return (
                <div
                  key={conv.id}
                  onClick={() => handleSelectConversation(conv.id)}
                  className={`p-4 flex items-center cursor-pointer border-l-4 ${isActive ? 'bg-white dark:bg-slate-900 border-blue-600' : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                >
                  <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center font-bold text-black dark:text-slate-300 flex-shrink-0 mr-3">
                    {otherP?.avatarInitials}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <p className={`font-semibold truncate ${isActive ? 'text-black dark:text-white' : 'text-black dark:text-slate-200'}`}>{otherP?.name}</p>
                      <p className="text-xs text-slate-400 flex-shrink-0">{formatTimestamp(lastMsg.timestamp)}</p>
                    </div>
                    <div className="flex justify-between items-start">
                      <p className="text-sm text-gray-800 dark:text-slate-400 truncate">{lastMsg.text}</p>
                      {unreadCount > 0 && <span className="flex-shrink-0 ml-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">{unreadCount}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main chat window */}
        <main className="flex-1 flex flex-col">
          {selectedConversation && otherParticipant ? (
            <>
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center font-bold text-black dark:text-slate-300">
                    {otherParticipant.avatarInitials}
                </div>
                <div>
                    <h2 className="font-semibold text-black dark:text-white">{otherParticipant.name}</h2>
                    <p className="text-xs text-green-500">Online</p>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-100 dark:bg-slate-900">
                {selectedConversation.messages.map((msg) => {
                    const isSender = msg.senderId === currentUser.id;
                    const sender = selectedConversation.participants.find(p => p.id === msg.senderId);

                    return (
                        <div key={msg.id} className={`flex items-end gap-2 ${isSender ? 'justify-end' : 'justify-start'}`}>
                            {!isSender && (
                                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {sender?.avatarInitials}
                                </div>
                            )}
                            <div className={`max-w-md p-3 rounded-lg ${isSender ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white dark:bg-slate-700 text-black dark:text-slate-200 rounded-bl-none'}`}>
                                <p>{msg.text}</p>
                                <p className={`text-xs mt-1 ${isSender ? 'text-blue-200' : 'text-slate-400'}`}>{formatTimestamp(msg.timestamp)}</p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 p-3 border border-slate-300 rounded-full bg-slate-100 dark:bg-slate-700 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button type="submit" className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 hover:bg-blue-700">
                    <PaperAirplaneIcon className="w-6 h-6" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-black bg-slate-100 dark:bg-slate-900">
                <ChatBubbleLeftRightIcon className="w-16 h-16 text-slate-300 dark:text-slate-600" />
                <h2 className="mt-4 text-xl font-semibold text-black">Select a conversation</h2>
                <p>Choose from your existing conversations on the left to start chatting.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MessagesPage;
