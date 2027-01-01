import { Building2, Mail, ShieldCheck, User } from "lucide-react";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import { FormInput } from "../../../components/ui/FormInput";
import { GlassCard } from "../../../components/ui/GlassCard";

interface AdminAccountCardProps {
  fullName: string;
  email: string;
  institution: string;
  isSaving: boolean;
  onNameChange: (value: string) => void;
  onInstitutionChange: (value: string) => void;
  onSave: () => void;
}

export function AdminAccountCard({
  fullName,
  email,
  institution,
  isSaving,
  onNameChange,
  onInstitutionChange,
  onSave,
}: AdminAccountCardProps) {
  return (
    <GlassCard className="p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Identitas Administrator
          </h2>
          <p className="text-xs text-[#64748B]">
            Nama ini ditampilkan saat Anda mengirim pengumuman atau membalas diskusi siswa di Komunitas.
          </p>
        </div>
        <Badge tone="orange">
          <ShieldCheck className="h-3.5 w-3.5" />
          Akses Admin
        </Badge>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            id="admin-settings-name"
            label="Nama Admin"
            leftIcon={<User className="h-4 w-4" />}
            value={fullName}
            onChange={(e) => onNameChange(e.target.value)}
          />
          <FormInput
            id="admin-settings-email"
            label="Email Akun (Tetap)"
            leftIcon={<Mail className="h-4 w-4" />}
            value={email}
            disabled
            className="cursor-not-allowed bg-slate-100/80 text-slate-500"
          />
        </div>

        <FormInput
          id="admin-settings-inst"
          label="Unit / Instansi Admin"
          placeholder="Contoh: Tim Admin Pilar"
          leftIcon={<Building2 className="h-4 w-4" />}
          value={institution}
          onChange={(e) => onInstitutionChange(e.target.value)}
        />

        <div className="pt-1">
          <Button type="button" onClick={onSave} disabled={isSaving}>
            {isSaving ? "Menyimpan..." : "Simpan Identitas Admin"}
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
