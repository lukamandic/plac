import { Pin, PinOff, Command } from "lucide-react";
import MiniBarChart from "../charts/MiniBarChart";
import { useConversationStats } from "../../hooks/useConversationStats";

export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
  online?: boolean;
}

interface UserCardProps {
  myUid: string;
  user: User;
  isPinned: boolean;
  onTogglePin: (userId: string) => void;
  onOpenChat: (user: User) => void;
}

export default function UserCard({ myUid, user, isPinned, onTogglePin, onOpenChat }: UserCardProps) {
  const { chartData, totalMessages } = useConversationStats(myUid, user.id);

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors ${
        isPinned
          ? "bg-slate-800 border-slate-700 border-l-4 border-l-amber-500"
          : "bg-slate-800 border-slate-700 hover:border-slate-600"
      }`}
    >
      <div className="relative flex-shrink-0">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm ${
            isPinned ? "bg-gradient-to-br from-amber-400 to-orange-600" : "bg-slate-600"
          }`}
        >
          {user.initials}
        </div>
        {user.online && (
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-800 ${
              isPinned ? "bg-amber-400" : "bg-emerald-400"
            }`}
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium truncate">{user.name}</span>
          {isPinned && (
            <span className="flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
              Pinned
            </span>
          )}
        </div>
        <p className="text-sm text-slate-400 truncate">{user.email}</p>
      </div>

      <MiniBarChart pinned={isPinned} chartData={chartData} totalMessages={totalMessages} />

      <button
        onClick={() => onTogglePin(user.id)}
        className={`flex-shrink-0 p-2.5 rounded-xl border transition-colors ${
          isPinned
            ? "bg-amber-500/20 border-amber-500/40 text-amber-400 hover:bg-amber-500/30"
            : "bg-slate-700 border-slate-600 text-slate-400 hover:text-slate-300 hover:border-slate-500"
        }`}
        title={isPinned ? "Unpin" : "Pin"}
      >
        {isPinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
      </button>

      <button
        onClick={() => onOpenChat(user)}
        className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm text-white transition-all ${
          isPinned
            ? "bg-gradient-to-r from-amber-400 to-orange-600 hover:from-amber-500 hover:to-orange-700"
            : "bg-gradient-to-r from-emerald-400 to-teal-600 hover:from-emerald-500 hover:to-teal-700"
        }`}
      >
        <Command className="w-3.5 h-3.5" />
        Chat
      </button>
    </div>
  );
}
