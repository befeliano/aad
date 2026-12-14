"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Trash2,
  Users,
  ShieldCheck,
  UserCog,
  Pencil,
  Plus,
  Loader2,
  Shuffle,
} from "lucide-react";
import { uyeAdiGuncelle, uyeEkle, uyeSil } from "@/app/panel/uyeler/actions";
import { useKaliciFiltre } from "@/lib/useKaliciFiltre";
import { createClient } from "@/lib/supabase/client";
import { DEPT_KEYS, DEPT_LABELS, LEADERSHIP_ROLES } from "@/lib/constants";
import { fmtDateTime } from "@/lib/format";
import { oneOf, trimTo, LIMITS } from "@/lib/security";
import { logAction } from "@/lib/audit";
import type { Profile, Role } from "@/lib/types";
import { useToast } from "@/components/ui/Toast";
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  Field,
  Modal,
} from "@/components/ui/Kit";
import { PageHeader } from "@/components/panel/PageHeader";

const ROLES = [
  "member",
  "captain",
  "vice",
  "admin",
  "advisor",
  "mentor",
  "sistem",
] as const;

const ROL_ADI: Record<string, string> = {
  member: "Üye",
  captain: "Birim Kaptanı",
  vice: "Takım Kaptan Yardımcısı",
  admin: "Takım Kaptanı",
  advisor: "Danışman Hoca",
  mentor: "Danışman",
  sistem: "Teknik Yönetici",
};

/** Okunması kolay rastgele şifre: harf + rakam + işaret, 12 karakter */
function sifreUret(): string {
  const harf = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
  const rakam = "23456789";
  const isaret = "!?*#";
  const r = (k: string) => k[crypto.getRandomValues(new Uint32Array(1))[0] % k.length];
  let s = "";
  for (let i = 0; i < 8; i++) s += r(harf);
  for (let i = 0; i < 3; i++) s += r(rakam);
  return s + r(isaret);
}

export function UyelerClient({
  myId,
  rolAtayabilir,
}: {
  myId: string;
  /** Rol ve birim atayabilir (takım kaptanı, teknik yönetici) */
  rolAtayabilir: boolean;
}) {
  const supabase = useMemo(() => createClient(), []);
  const { toast } = useToast();

  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useKaliciFiltre("uyeler.q", "");
  const [delTarget, setDelTarget] = useState<Profile | null>(null);
  const [ekleAcik, setEkleAcik] = useState(false);
  const [ekleniyor, setEkleniyor] = useState(false);
  const [yeniSifre, setYeniSifre] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast("Üyeler yüklenemedi: " + error.message, "error");
    else setUsers((data as Profile[]) || []);
    setLoading(false);
  }, [supabase, toast]);

  useEffect(() => {
    /* load() asenkrondur: setState ancak ağ yanıtı geldikten sonra çalışır. */
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
    const ch = supabase
      .channel("realtime:profiles")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "profiles" },
        () => load()
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [supabase, load]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLocaleLowerCase("tr");
    if (!needle) return users;
    return users.filter((u) =>
      `${u.full_name || ""} ${u.username || ""} ${u.email || ""} ${
        DEPT_LABELS[u.department || ""] || u.department || ""
      }`
        .toLocaleLowerCase("tr")
        .includes(needle)
    );
  }, [users, q]);

  const stats = useMemo(
    () => ({
      total: users.length,
      admins: users.filter((u) =>
        (LEADERSHIP_ROLES as readonly string[]).includes(u.role)
      ).length,
      unassigned: users.filter((u) => !u.department).length,
    }),
    [users]
  );

  /** Yanlış yazılmış isimleri düzeltmek için — satırdaki kalemle */
  const [duzenlenenAd, setDuzenlenenAd] = useState<string | null>(null);

  async function adKaydet(user: Profile, ham: string) {
    setDuzenlenenAd(null);
    const yeni = trimTo(ham, LIMITS.name);
    if (!yeni || yeni === (user.full_name || "")) return;

    setUsers((v) => v.map((u) => (u.id === user.id ? { ...u, full_name: yeni } : u)));
    // Sunucuda: rol atamayan hesap yöneticileri de isim düzeltebilsin
    const r = await uyeAdiGuncelle(user.id, yeni);
    if (!r.ok) {
      toast("İsim güncellenemedi: " + r.hata, "error");
      load();
      return;
    }
    toast("İsim güncellendi.");
  }

  async function updateField(
    user: Profile,
    field: "role" | "department",
    rawValue: string
  ) {
    // Kendi rolünü değiştirmeyi engelle (kilitlenmeyi önler)
    if (field === "role" && user.id === myId) {
      toast("Kendi rolünüzü değiştiremezsiniz.", "error");
      return;
    }
    const value =
      field === "role"
        ? oneOf<Role>(rawValue, ROLES, "member")
        : rawValue === ""
          ? null
          : oneOf(rawValue, DEPT_KEYS, "ortak");

    // İyimser güncelleme
    setUsers((v) =>
      v.map((u) => (u.id === user.id ? { ...u, [field]: value } : u))
    );

    const { error } = await supabase
      .from("profiles")
      .update({ [field]: value })
      .eq("id", user.id);

    if (error) {
      toast("Güncellenemedi: " + error.message, "error");
      load();
      return;
    }
    logAction(supabase, "update", "profiles", user.id, { [field]: value });
    toast(field === "role" ? "Rol güncellendi." : "Departman güncellendi.");
  }

  async function doDelete() {
    if (!delTarget) return;
    const hedef = delTarget;
    setDelTarget(null);
    // Profil ve giriş hesabı birlikte silinir (sunucuda, servis anahtarıyla)
    const r = await uyeSil(hedef.id);
    if (!r.ok) toast("Silinemedi: " + r.hata, "error");
    else toast(`${hedef.full_name || "Üye"} silindi.`);
    load();
  }

  async function ekle(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setEkleniyor(true);
    const r = await uyeEkle({
      ad: String(fd.get("ad") || ""),
      eposta: String(fd.get("eposta") || ""),
      sifre: yeniSifre,
      birim: String(fd.get("birim") || ""),
      rol: String(fd.get("rol") || "member"),
    });
    setEkleniyor(false);
    if (!r.ok) {
      toast(r.hata, "error");
      return;
    }
    toast("Hesap açıldı. E-posta ve şifreyi üyeye özelden iletin.");
    setEkleAcik(false);
    setYeniSifre("");
    load();
  }

  /** Bu satırı silebilir miyim — sunucu da aynı kuralı uygular */
  const silinebilir = (u: Profile) =>
    u.id !== myId &&
    u.role !== "sistem" &&
    (rolAtayabilir || !(LEADERSHIP_ROLES as readonly string[]).includes(u.role));

  return (
    <>
      <PageHeader
        title="Üye Yönetimi"
        desc={
          rolAtayabilir
            ? "Üye hesabı açma ve silme, rol ve birim atamaları."
            : "Üye hesabı açma ve silme. Rol ve birim atamayı takım kaptanı yapar."
        }
      >
        <Button
          onClick={() => {
            setYeniSifre(sifreUret());
            setEkleAcik(true);
          }}
        >
          <Plus size={16} />
          Üye Ekle
        </Button>
      </PageHeader>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Tile icon={<Users size={18} />} label="Toplam Üye" value={String(stats.total)} />
        <Tile icon={<ShieldCheck size={18} />} label="Kaptan + Yardımcı" value={String(stats.admins)} />
        <Tile
          icon={<UserCog size={18} />}
          label="Departmansız"
          value={String(stats.unassigned)}
          tone={stats.unassigned > 0 ? "warn" : undefined}
        />
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
          <div className="relative min-w-[200px] flex-1 sm:max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3"
            />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="İsim, e-posta veya departman ara…"
              className="field !pl-9"
            />
          </div>
          <span className="ml-auto text-xs text-ink-3">{filtered.length} üye</span>
        </div>

        {loading ? (
          <div className="px-5 py-16 text-center text-sm text-ink-3">Yükleniyor…</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon={<Users size={30} />} title="Üye bulunamadı" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="border-b border-line text-left">
                  {["Üye", "E-posta", "Departman", "Rol", "Son Görülme", ""].map((h, i) => (
                    <th
                      key={h + i}
                      className="px-4 py-3 text-[11.5px] font-semibold uppercase tracking-wider text-ink-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => {
                  const isMe = u.id === myId;
                  return (
                    <tr
                      key={u.id}
                      className={`border-b border-line last:border-0 ${
                        isMe ? "bg-accent-soft" : "hover:bg-bg-2/60"
                      }`}
                    >
                      <td className="px-4 py-3">
                        {duzenlenenAd === u.id ? (
                          <input
                            autoFocus
                            defaultValue={u.full_name || ""}
                            maxLength={LIMITS.name}
                            aria-label="Ad Soyad"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                              if (e.key === "Escape") setDuzenlenenAd(null);
                            }}
                            onBlur={(e) => void adKaydet(u, e.target.value)}
                            className="field !py-1 !text-[13px]"
                          />
                        ) : (
                          <div className="flex items-center gap-1.5 font-semibold text-ink">
                            {u.full_name || "(İsim yok)"}
                            {isMe && (
                              <span className="text-[11.5px] font-medium text-accent">· siz</span>
                            )}
                            <button
                              type="button"
                              onClick={() => setDuzenlenenAd(u.id)}
                              aria-label={`${u.full_name || "Üye"} adını düzenle`}
                              title="Adı düzenle"
                              className="rounded p-1 text-ink-3 transition-colors hover:bg-bg-2 hover:text-ink"
                            >
                              <Pencil size={12} />
                            </button>
                          </div>
                        )}
                        <div className="mt-0.5 text-[12px] text-ink-3">
                          @{u.username || "?"}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[12.5px] text-ink-2">
                        {u.email || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={u.department || ""}
                          onChange={(e) => updateField(u, "department", e.target.value)}
                          disabled={!rolAtayabilir}
                          title={rolAtayabilir ? undefined : "Birimi takım kaptanı atar"}
                          className="field !w-auto !py-1.5 !text-[13px] disabled:opacity-55"
                          aria-label={`${u.full_name} departmanı`}
                        >
                          <option value="">— Atanmamış —</option>
                          {DEPT_KEYS.map((k) => (
                            <option key={k} value={k}>{DEPT_LABELS[k]}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role}
                          onChange={(e) => updateField(u, "role", e.target.value)}
                          disabled={isMe || !rolAtayabilir}
                          title={
                            isMe
                              ? "Kendi rolünüzü değiştiremezsiniz"
                              : !rolAtayabilir
                                ? "Rolü takım kaptanı atar"
                                : undefined
                          }
                          className="field !w-auto !py-1.5 !text-[13px] disabled:opacity-55"
                          aria-label={`${u.full_name} rolü`}
                        >
                          <option value="member">Üye</option>
                          <option value="captain">Birim Kaptanı</option>
                          <option value="vice">Takım Kaptan Yardımcısı</option>
                          <option value="admin">Takım Kaptanı</option>
                          <option value="advisor">Danışman Hoca</option>
                          <option value="mentor">Danışman</option>
                          <option value="sistem">Teknik Yönetici</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-[12.5px] text-ink-3">
                        {u.last_seen ? fmtDateTime(u.last_seen) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        {silinebilir(u) && (
                          <button
                            type="button"
                            onClick={() => setDelTarget(u)}
                            aria-label="Üyeyi sil"
                            className="flex size-7 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-bad/12 hover:text-bad"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-warn/30 bg-warn/8 p-4">
        <Badge tone="warn">Not</Badge>
        <p className="text-[13px] leading-relaxed text-ink-2">
          Silmek üyenin <strong>giriş hesabını da</strong> kapatır; geri alınamaz.
          Görev, uçuş, mülakat notu gibi kayıtları silinmez, yalnızca kimin
          oluşturduğu bilgisi boşalır.
        </p>
      </div>

      <Modal open={ekleAcik} onClose={() => setEkleAcik(false)} title="Üye Ekle">
        <form onSubmit={ekle} className="space-y-4">
          <Field label="Ad Soyad">
            <input name="ad" required maxLength={LIMITS.name} className="field" placeholder="örn. Ali Yılmaz" />
          </Field>
          <Field label="E-posta" hint="Panele bu adresle girecek. Takım düzeni: adsoyad@aad.com">
            <input name="eposta" type="email" required maxLength={200} className="field" placeholder="aliyilmaz@aad.com" autoComplete="off" />
          </Field>
          <Field label="Şifre" hint="En az 8 karakter. Üyeye özelden iletin; ilk girişte Profilim'den değiştirebilir.">
            <div className="flex gap-2">
              <input
                value={yeniSifre}
                onChange={(e) => setYeniSifre(e.target.value)}
                required
                minLength={8}
                maxLength={72}
                className="field tabular"
                autoComplete="new-password"
                aria-label="Şifre"
              />
              <button
                type="button"
                onClick={() => setYeniSifre(sifreUret())}
                title="Yeni rastgele şifre"
                aria-label="Yeni rastgele şifre üret"
                className="flex shrink-0 items-center justify-center rounded-lg border border-line px-3 text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
              >
                <Shuffle size={15} />
              </button>
            </div>
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Birim">
              <select name="birim" defaultValue="" className="field">
                <option value="">— Atanmamış —</option>
                {DEPT_KEYS.map((k) => (
                  <option key={k} value={k}>{DEPT_LABELS[k]}</option>
                ))}
              </select>
            </Field>
            <Field label="Rol" hint={rolAtayabilir ? undefined : "Tam yetkili rolleri takım kaptanı verir"}>
              <select name="rol" defaultValue="member" className="field">
                {(rolAtayabilir ? ROLES : (["member", "captain"] as const)).map((r) => (
                  <option key={r} value={r}>{ROL_ADI[r]}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="flex justify-end gap-2.5 border-t border-line pt-4">
            <Button type="button" variant="outline" onClick={() => setEkleAcik(false)}>
              Vazgeç
            </Button>
            <Button type="submit" disabled={ekleniyor}>
              {ekleniyor ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
              Hesabı aç
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!delTarget}
        message={`"${
          delTarget?.full_name || delTarget?.username
        }" üyesinin hesabı kalıcı olarak silinecek; bu kişi artık panele giremez.`}
        onConfirm={doDelete}
        onCancel={() => setDelTarget(null)}
      />
    </>
  );
}

function Tile({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone?: "warn";
}) {
  return (
    <div className="rounded-2xl border border-line bg-bg-1 p-5">
      <div className="flex items-center gap-2 text-ink-3">
        {icon}
        <span className="text-[12.5px] font-semibold">{label}</span>
      </div>
      <div
        className={`display tabular mt-3 text-3xl ${
          tone === "warn" ? "text-warn" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
