"use client";

import { ContactForm } from "./ContactForm";
import { Reveal } from "@/components/ui/Reveal";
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
    <section className="relative pt-[calc(7rem+env(safe-area-inset-top))]">
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <PageIntro title={t(S.iletisim.baslik)} lead={t(S.iletisim.lead)} />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Bilgiler */}
          <div className="space-y-8">
            <Reveal>
              <div className="border-t border-line pt-4">
                <h2 className="mb-2 text-sm font-semibold text-ink-3">{t(S.iletisim.adres)}</h2>
                <p className="text-lg leading-relaxed text-ink">
                  {t(S.hero.universite)}
                  <br />
                  {TEAM.address}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="border-t border-line pt-4">
                <h2 className="mb-2 text-sm font-semibold text-ink-3">{t(S.iletisim.eposta)}</h2>
                <a
                  href={`mailto:${TEAM.email}`}
                  className="break-all text-lg text-ink transition-colors hover:text-accent"
                >
                  {TEAM.email}
                </a>
              </div>
            </Reveal>

            <Reveal>
              <div className="border-t border-line pt-4">
                <h2 className="mb-3 text-sm font-semibold text-ink-3">{t(S.iletisim.yonetim)}</h2>
                <ul className="space-y-3.5">
                  {leads.map((l) => (
                    <li key={l.name}>
                      <div className="text-[15px] font-semibold text-ink">
                        {l.name}
                      </div>
                      <div className="text-[12.5px] text-ink-3">{l.role}</div>
                      {l.email && (
                        <a
                          href={`mailto:${l.email}`}
                          className="mt-0.5 block break-all text-[13.5px] text-ink-2 transition-colors hover:text-accent"
                        >
                          {l.email}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="border-t border-line pt-4">
                <h2 className="mb-3 text-sm font-semibold text-ink-3">{t(S.iletisim.sosyal)}</h2>
                <ul className="space-y-2">
                  {SOCIALS.map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 text-ink-2 transition-colors hover:text-ink"
                      >
                        <span className="flex size-9 items-center justify-center rounded border border-line transition-colors group-hover:border-accent group-hover:text-accent">
                          <SocialIcon name={s.key} size={16} />
                        </span>
                        <span>
                          <span className="block text-[13px] font-semibold text-ink">
                            {s.label}
                          </span>
                          <span className="block text-[12.5px] text-ink-3">
                            {s.handle}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
