import { Pin, MessageSquareDashed } from "lucide-react";
import UserCard, { User } from "./UserCard";

interface UserListProps {
  myUid: string;
  users: User[];
  pinnedIds: string[];
  onTogglePin: (userId: string) => void;
  onOpenChat: (user: User) => void;
}

export default function UserList({ myUid, users, pinnedIds, onTogglePin, onOpenChat }: UserListProps) {
  const pinnedCount = pinnedIds.length;

  const sorted = [...users].sort((a, b) => {
    const aPinned = pinnedIds.includes(a.id);
    const bPinned = pinnedIds.includes(b.id);
    if (aPinned && !bPinned) return -1;
    if (!aPinned && bPinned) return 1;
    return 0;
  });

  return (
    <div>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Registered Users</h1>
          <p className="text-sm text-slate-400 mt-1">Click on a user to start a conversation</p>
        </div>
        {pinnedCount > 0 && (
          <div className="flex items-center gap-1.5 text-sm text-amber-400 mt-1">
            <Pin className="w-4 h-4" />
            <span>{pinnedCount} pinned</span>
          </div>
        )}
      </div>

      {users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4">
            <MessageSquareDashed className="w-8 h-8 text-slate-500" />
          </div>
          <p className="text-white font-medium mb-1">No conversations yet</p>
          <p className="text-sm text-slate-400">Other registered users will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((user) => (
            <UserCard
              key={user.id}
              myUid={myUid}
              user={user}
              isPinned={pinnedIds.includes(user.id)}
              onTogglePin={onTogglePin}
              onOpenChat={onOpenChat}
            />
          ))}
        </div>
      )}
    </div>
  );
}
