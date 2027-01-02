import { LogOut } from "lucide-react";
import { AVATAR_COLORS } from "@/components/avatar";
import { GlassCard } from "../../../components/ui/GlassCard";

interface ProfileSidebarNavProps {
  fullName: string;
  email: string;
  avatar: string;
  isAdmin: boolean;
  onSelectAvatar: (color: string) => void;
  onRequestLogout: () => void;
}

export function ProfileSidebarNav({
  fullName,
  email,
  avatar,
  isAdmin,
  onSelectAvatar,
  onRequestLogout,
}: ProfileSidebarNavProps) {
  const sections: Array<[string, string]> = [
    ["akun", "Akun"],
    ...(isAdmin ? [] : [["pengingat", "Target & pengingat"] as [string, string]]),
    ["tampilan", "Tampilan"],
  ];

  return (
    <aside className="space-y-4 lg:sticky lg:top-4">
      <GlassCard className="p-5 text-center">
        <span
          className="mx-auto grid h-20 w-20 place-items-center rounded-full text-3xl font-extrabold text-white"
          style={{ background: avatar }}
        >
          {(fullName || "P").charAt(0).toUpperCase()}
        </span>
        <p className="mt-3 truncate font-bold text-[#0F172A]">
          {fullName || "Pelajar"}
        </p>
        <p className="truncate text-xs text-[#64748B]">{email}</p>
        <div
          role="radiogroup"
          aria-label="Warna profil"
          className="mt-4 flex justify-center gap-2"
        >
          {AVATAR_COLORS.map((color, idx) => (
            <button
              key={color}
              type="button"
              role="radio"
              aria-checked={avatar === color}
              aria-label={`Warna ${idx + 1}`}
              onClick={() => onSelectAvatar(color)}
              className={`h-6 w-6 rounded-full ${avatar === color ? "ring-2 ring-slate-900 ring-offset-2" : ""}`}
              style={{ background: color }}
            />
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-2">
        <nav aria-label="Bagian pengaturan" className="text-sm font-semibold text-slate-700">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="block rounded-2xl px-3 py-2 hover:bg-slate-100">
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={onRequestLogout}
            className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-rose-600 hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" />
            Keluar
          </button>
        </nav>
      </GlassCard>
    </aside>
  );
}
