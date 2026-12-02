import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/landing-content";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/Footer";
import { ArrowLeftIcon } from "@/components/Icons";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata: Metadata = {
  title: "Política de Privacidade | Bodyincision",
  description:
    "Política de Privacidade e proteção de dados pessoais da Bodyincision em conformidade com a LGPD.",
};

export default function PoliticaPrivacidadePage() {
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
              Privacidade e Proteção de Dados
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
              Política de Privacidade
            </h1>
            <p className="mt-3 text-sm text-ink-subtle">
              Controladora: {legal.companyName} — CNPJ {legal.cnpj}
            </p>
          </div>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">1. Finalidade da coleta de dados</h2>
            <p>
              Os dados pessoais fornecidos no formulário de candidatura ao Programa Paciente Modelo
              (nome completo, telefone WhatsApp com DDD e disponibilidade prevista de investimento)
              são coletados exclusivamente para viabilizar o contato da equipe comercial e de
              atendimento da Bodyincision, apresentar informações sobre o programa e verificar a
              possibilidade de agendamento de avaliação.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">2. Base legal e consentimento</h2>
            <p>
              O tratamento dos dados ocorre em conformidade com a Lei Geral de Proteção de Dados
              Pessoais (Lei nº 13.709/2018 — LGPD), mediante consentimento expresso da titular no
              momento do envio do formulário e para execução de procedimentos preliminares
              relacionados ao atendimento solicitado.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">3. Compartilhamento e mensuração</h2>
            <p>
              A Bodyincision não comercializa dados pessoais. Os registros de candidatura podem ser
              processados em ferramentas seguras de gestão de relacionamento (CRM) e automação de
              atendimento contratadas pela empresa. Ferramentas de mensuração e mídia recebem apenas
              eventos técnicos agregados de navegação e conversão, sem transmissão de nome,
              telefone, faixa de investimento ou informações de saúde.
            </p>
          </section>

          <section className="space-y-3 text-[15px] leading-[1.75] text-ink-muted">
            <h2 className="text-lg font-semibold text-ink">4. Direitos da titular</h2>
            <p>
              Você pode solicitar, a qualquer momento, a confirmação da existência de tratamento, o
              acesso, a correção de dados incompletos ou a eliminação de seus dados pessoais, bem
              como revogar o consentimento concedido, entrando em contato pelo canal:{" "}
              <span className="font-medium text-ink">{legal.privacyEmail}</span>.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
