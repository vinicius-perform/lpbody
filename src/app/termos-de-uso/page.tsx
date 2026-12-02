import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/landing-content";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/Footer";
import { ArrowLeftIcon } from "@/components/Icons";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Termos de Uso | Bodyincision",
  description:
    "Termos e condições de uso da página institucional do Programa Paciente Modelo da Bodyincision.",
};

export default function TermosDeUsoPage() {
  const { legal } = SITE_CONFIG;

  return (
    <>
      <header className="border-b border-white/10 bg-espresso py-6 text-white">
        <div className="mx-auto flex max-w-[900px] items-center justify-between px-4 sm:px-6">
          <TrackedLink href="/" aria-label="Voltar para a página inicial da Bodyincision">
            <BrandLogo variant="light" size="sm" />
          </TrackedLink>
          <TrackedLink
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#E5DAD4] hover:text-white"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Voltar</span>
          </TrackedLink>
        </div>
      </header>

      <main className="flex-1 bg-offwhite py-14 sm:py-20 text-ink">
        <article className="mx-auto max-w-[900px] px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-burgundy">
              Condições Institucionais
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Termos de Uso
            </h1>
            <p className="mt-3 text-sm text-ink-subtle">
              Responsável: {legal.companyName} — CNPJ {legal.cnpj}
            </p>
          </div>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">1. Natureza informativa</h2>
            <p>
              Esta página tem caráter informativo e destina-se à captação de candidaturas de
              interessadas em conhecer o Programa Paciente Modelo da Bodyincision. O preenchimento do
              formulário não garante seleção automática nem substitui a avaliação presencial.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">2. Elegibilidade e indicação</h2>
            <p>
              A participação no programa está condicionada à análise de perfil, avaliação técnica
              individualizada, critérios de elegibilidade e disponibilidade de agenda da unidade.
              Condições comerciais específicas são apresentadas exclusivamente pela equipe oficial
              da Bodyincision durante o atendimento.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">3. Propriedade intelectual</h2>
            <p>
              A marca Bodyincision, textos, layout, logomarca e materiais audiovisuais exibidos nesta
              página são protegidos pela legislação de propriedade intelectual, sendo vedada sua
              reprodução não autorizada.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">4. Contato institucional</h2>
            <p>
              Dúvidas sobre estes Termos podem ser encaminhadas para{" "}
              <span className="font-medium text-ink">{legal.contactEmail}</span>.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
