"use server";

import { getSession, hesapYonetebilir, rolAtayabilir } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEPT_KEYS, LEADERSHIP_ROLES } from "@/lib/constants";

/* ============================================================
   Üye hesabı açma / silme / ad düzeltme — sunucuda, servis anahtarıyla

   Supabase'e girip "Add user" demeye gerek kalmasın diye. Yetki:
   lib/auth.ts hesapYonetebilir() (takım kaptanı, teknik yönetici,
   Yazılım birim kaptanı, adıyla yetkilendirilenler).

   Servis anahtarı RLS'i atladığı için TÜM kontroller burada:
   - Rol atayamayan (rolAtayabilir değil) yalnızca Üye ya da Birim Kaptanı
     hesabı açar; tam yetkili hesabı silemez.
   - Kimse kendini ve teknik yönetici hesabını silemez.
   Her işlem audit_log'a yazılır.
   ============================================================ */

type Sonuc = { ok: true; id?: string } | { ok: false; hata: string };

const TUM_ROLLER = ["member", "captain", "vice", "admin", "advisor", "mentor", "sistem"];
const SINIRLI_ROLLER = ["member", "captain"];
const EPOSTA = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

async function yetkiliMi() {
  const s = await getSession();
  if (!s) return { hata: "Oturum yok." } as const;
  if (!hesapYonetebilir(s)) return { hata: "Bu işlem için yetkiniz yok." } as const;
  const admin = createAdminClient();
  if (!admin) {
    return {
      hata: "Sunucuda SUPABASE_SERVICE_ROLE_KEY tanımlı değil; hesap işlemleri yapılamıyor.",
    } as const;
  }
  return { s, admin } as const;
}

async function kaydet(
  admin: NonNullable<ReturnType<typeof createAdminClient>>,
  userId: string,
  action: "create" | "update" | "delete",
  recordId: string,
  details: Record<string, unknown>
) {
  await admin
    .from("audit_log")
    .insert([{ user_id: userId, action, table_name: "profiles", record_id: recordId, details }]);
}

export async function uyeEkle(g: {
  ad: string;
  eposta: string;
  sifre: string;
  birim: string;
  rol: string;
}): Promise<Sonuc> {
  const y = await yetkiliMi();
  if ("hata" in y) return { ok: false, hata: y.hata! };
  const { s, admin } = y;

  const ad = String(g.ad || "").trim().slice(0, 200);
  const eposta = String(g.eposta || "").trim().toLowerCase().slice(0, 200);
  const sifre = String(g.sifre || "");
  const birim = String(g.birim || "");
  const rol = String(g.rol || "member");

  if (!ad) return { ok: false, hata: "Ad Soyad zorunlu." };
  if (!EPOSTA.test(eposta)) return { ok: false, hata: "Geçerli bir e-posta yazın." };
  if (sifre.length < 8 || sifre.length > 72) {
    return { ok: false, hata: "Şifre 8–72 karakter olmalı." };
  }
  if (birim && !(DEPT_KEYS as readonly string[]).includes(birim)) {
    return { ok: false, hata: "Geçersiz birim." };
  }
  const izinli = rolAtayabilir(s) ? TUM_ROLLER : SINIRLI_ROLLER;
  if (!izinli.includes(rol)) {
    return { ok: false, hata: "Bu rolü atama yetkiniz yok." };
  }

  const { data, error } = await admin.auth.admin.createUser({
    email: eposta,
    password: sifre,
    email_confirm: true,
    user_metadata: { full_name: ad },
  });
  if (error || !data.user) {
    const zatenVar = /already|registered|exists/i.test(error?.message || "");
    return {
      ok: false,
      hata: zatenVar ? "Bu e-postayla bir hesap zaten var." : `Hesap açılamadı: ${error?.message}`,
    };
  }

  const { error: pErr } = await admin.from("profiles").upsert(
    [
      {
        id: data.user.id,
        email: eposta,
        full_name: ad,
        username: eposta.split("@")[0],
        role: rol,
        department: birim || null,
      },
    ],
    { onConflict: "id" }
  );
  if (pErr) {
    // Yarım hesap kalmasın
    await admin.auth.admin.deleteUser(data.user.id);
    return { ok: false, hata: `Profil yazılamadı, hesap geri alındı: ${pErr.message}` };
  }

  await kaydet(admin, s.userId, "create", data.user.id, { ad, eposta, rol, birim });
  return { ok: true, id: data.user.id };
}

export async function uyeSil(id: string): Promise<Sonuc> {
  const y = await yetkiliMi();
  if ("hata" in y) return { ok: false, hata: y.hata! };
  const { s, admin } = y;

  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, hata: "Geçersiz üye." };
  if (id === s.userId) return { ok: false, hata: "Kendi hesabınızı silemezsiniz." };

  const { data: hedef } = await admin
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", id)
    .maybeSingle();
  const rol = hedef?.role ?? "member";
  if (rol === "sistem") return { ok: false, hata: "Teknik yönetici hesabı silinemez." };
  if ((LEADERSHIP_ROLES as readonly string[]).includes(rol) && !rolAtayabilir(s)) {
    return { ok: false, hata: "Tam yetkili hesapları yalnızca takım kaptanı silebilir." };
  }

  await admin.from("profiles").delete().eq("id", id);
  const { error } = await admin.auth.admin.deleteUser(id);
  if (error && !/not.?found/i.test(error.message)) {
    return { ok: false, hata: `Hesap silinemedi: ${error.message}` };
  }

  await kaydet(admin, s.userId, "delete", id, {
    ad: hedef?.full_name ?? null,
    eposta: hedef?.email ?? null,
  });
  return { ok: true };
}

export async function uyeAdiGuncelle(id: string, ham: string): Promise<Sonuc> {
  const y = await yetkiliMi();
  if ("hata" in y) return { ok: false, hata: y.hata! };
  const { s, admin } = y;

  const ad = String(ham || "").trim().slice(0, 200);
  if (!ad) return { ok: false, hata: "Ad boş olamaz." };
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, hata: "Geçersiz üye." };

  const { error } = await admin.from("profiles").update({ full_name: ad }).eq("id", id);
  if (error) return { ok: false, hata: error.message };
  /* Görevlerde atanan kişi adı metin olarak da duruyor; kimlikle bağlı
     görevlerde yeni adı yaz ki "Bana atananlar" süzgeci tutsun */
  await admin.from("tasks").update({ assignee: ad }).eq("assignee_id", id);
  await kaydet(admin, s.userId, "update", id, { alan: "full_name" });
  return { ok: true };
}
