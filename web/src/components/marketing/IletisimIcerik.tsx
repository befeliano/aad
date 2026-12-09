"use client";

import { ContactForm } from "./ContactForm";
import { PageIntro } from "./PageIntro";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TEAM, SOCIALS } from "@/lib/constants";
import { useTeamLeads } from "@/lib/content";
import { S, useT } from "@/lib/i18n";

/** /iletisim sayfasının tamamı — sayfa yalnızca metadata için sunucuda kalır */
export function IletisimIcerik() {
  const t = useT();
  const leads = useTeamLeads();

  return (
    <>
      <PageIntro title={t(S.iletisim.baslik)} lead={t(S.iletisim.lead)} />

      <div className="wrap grid gap-14 border-t border-line pt-12 pb-32 lg:grid-cols-12 lg:gap-6">
        {/* Bilgiler */}
        <dl className="lg:col-span-4">
          <div className="border-b border-line pb-6">
            <dt className="text-[13px] text-ink-3">{t(S.iletisim.adres)}</dt>
            <dd className="mt-2 text-[16px] leading-relaxed text-ink">
              {t(S.hero.universite)}
              <br />
              {TEAM.address}
            </dd>
          </div>

          <div className="border-b border-line py-6">
            <dt className="text-[13px] text-ink-3">{t(S.iletisim.eposta)}</dt>
            <dd className="mt-2">
              <a href={`mailto:${TEAM.email}`} className="data text-[15px] break-all text-ink">
                <span className="link">{TEAM.email}</span>
              </a>
            </dd>
          </div>

          <div className="border-b border-line py-6">
            <dt className="text-[13px] text-ink-3">{t(S.iletisim.yonetim)}</dt>
            <dd className="mt-2 space-y-3">
              {leads.map((l) => (
                <div key={l.name}>
                  <div className="text-[16px] font-semibold text-ink">{l.name}</div>
                  <div className="text-[14px] text-ink-3">{l.role}</div>
                  {l.email && (
                    <a href={`mailto:${l.email}`} className="data mt-0.5 block text-[13.5px] break-all text-ink-2">
                      <span className="link">{l.email}</span>
                    </a>
                  )}
                </div>
              ))}
            </dd>
          </div>

          <div className="py-6">
            <dt className="text-[13px] text-ink-3">{t(S.iletisim.sosyal)}</dt>
            <dd className="mt-2">
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-11 items-center gap-3 text-ink-2 transition-colors hover:text-ink"
                    >
                      <SocialIcon name={s.key} size={17} />
                      <span className="text-[15px] font-medium text-ink">{s.label}</span>
                      <span className="data text-[13px] text-ink-3">{s.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        {/* Form */}
        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
