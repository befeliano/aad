import { redirect } from "next/navigation";
import { getSession, hesapYonetebilir, rolAtayabilir } from "@/lib/auth";
import { UyelerClient } from "@/components/panel/uyeler/UyelerClient";
import { AccessDenied } from "@/components/panel/AccessDenied";

export const metadata = { title: "Üye Yönetimi" };

/**
 * Hesap açma/silme: takım kaptanı, teknik yönetici, Yazılım birim kaptanı
 * ve adıyla yetkilendirilenler (lib/auth.ts hesapYonetebilir).
 * Rol ve birim atama: yalnızca takım kaptanı ve teknik yönetici
 * (DB'de de: yetki-duzeltmeleri-3.sql).
 */
export default async function Page() {
  const session = await getSession();
  if (!session) redirect("/giris?next=/panel/uyeler");
  if (!hesapYonetebilir(session)) {
    return (
      <AccessDenied
        title="Üye Yönetimi"
        mesaj="Üye Yönetimi takım kaptanına ve hesap açmakla görevli kişilere açıktır."
      />
    );
  }
  return (
    <UyelerClient myId={session.userId} rolAtayabilir={rolAtayabilir(session)} />
  );
}
