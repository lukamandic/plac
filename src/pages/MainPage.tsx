import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import UserList from "../components/users/UserList";
import ChatModal from "../components/chat/ChatModal";
import { User } from "../components/users/UserCard";
import { useAuth } from "../hooks/useAuth";
import { useUsers } from "../hooks/useUsers";
import { usePinnedUsers } from "../hooks/usePinnedUsers";

function getInitials(displayName: string) {
  return displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function MainPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { users: dbUsers, loading } = useUsers();
  const { pinnedIds, togglePin } = usePinnedUsers();

  const [openChatUser, setOpenChatUser] = useState<User | null>(null);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const displayName = user?.displayName ?? user?.email ?? "";
  const email = user?.email ?? "";
  const initials = getInitials(displayName);

  const users: User[] = dbUsers.map((u) => ({
    id: u.id,
    name: u.displayName,
    email: u.email,
    initials: getInitials(u.displayName),
  }));

  const handleOpenChat = (chatUser: User) => setOpenChatUser(chatUser);
  const handleCloseChat = () => setOpenChatUser(null);


  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header userName={displayName} userEmail={email} userInitials={initials} onLogout={handleLogout} />
      <main className="flex-1 px-6 py-8 w-full max-w-4xl mx-auto">
        <UserList
          myUid={user?.uid ?? ""}
          users={users}
          pinnedIds={pinnedIds}
          onTogglePin={togglePin}
          onOpenChat={handleOpenChat}
        />
      </main>

      {openChatUser && user && (
        <ChatModal
          myUid={user.uid}
          user={openChatUser}
          onClose={handleCloseChat}
        />
      )}
    </div>
  );
}
