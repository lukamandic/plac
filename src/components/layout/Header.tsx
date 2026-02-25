import { Command, LogOut } from "lucide-react";

interface HeaderProps {
  userName?: string;
  userEmail?: string;
  userInitials?: string;
  onLogout?: () => void;
}

export default function Header({
  userName,
  userEmail,
  userInitials,
  onLogout,
}: HeaderProps) {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
          <Command className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-white font-bold leading-tight">Plac</h1>
          <p className="text-emerald-400 text-xs">Connect instantly</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-white text-sm font-medium">{userName}</p>
          <p className="text-slate-400 text-xs">{userEmail}</p>
        </div>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
          <span className="text-white text-xs font-bold">{userInitials}</span>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          title="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
