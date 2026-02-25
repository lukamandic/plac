import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import { User } from "../users/UserCard";
import { useMessages } from "../../hooks/useMessages";

interface ChatModalProps {
  myUid: string;
  user: User;
  onClose: () => void;
}

export default function ChatModal({ myUid, user, onClose }: ChatModalProps) {
  const { messages, sendMessage } = useMessages(myUid, user.id);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatted = messages.map((msg) => ({
    id: msg.id,
    text: msg.text,
    sent: msg.senderId === myUid,
    timestamp: new Date(msg.timestamp).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  }));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl flex flex-col overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 p-4 border-b border-slate-700">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">{user.initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium truncate">{user.name}</p>
            <p className="text-slate-400 text-xs truncate">{user.email}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px] max-h-[420px]">
          {formatted.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-500 text-sm">No messages yet. Say hello!</p>
            </div>
          ) : (
            formatted.map((msg) => (
              <MessageBubble key={msg.id} text={msg.text} timestamp={msg.timestamp} sent={msg.sent} />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <MessageInput onSend={sendMessage} />
      </div>
    </div>
  );
}
