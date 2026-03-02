import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de uso da plataforma Busca CRECI. Saiba como o serviço funciona e suas limitações.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function Termos() {
  return (
    <div className="min-h-screen pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-muted">
            Última atualização: Janeiro de 2025
          </p>
        </div>

        <div className="space-y-8">
          <section className="rounded-xl border border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted">
              O <strong className="text-foreground">BuscaCRECI</strong> é uma
              plataforma de consulta pública que centraliza informações sobre
              corretores de imóveis registrados nos CRECIs estaduais, com base
              em dados públicos disponíveis nos sites oficiais.
            </p>
          </section>

          <section>
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Funcionamento
            </h2>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm leading-relaxed text-muted">
                A consulta é realizada sob demanda, e os dados são armazenados
                temporariamente para fins de cache e performance. Esse cache é
                atualizado a cada 3 meses, a fim de evitar sobrecarga nas fontes
                oficiais e garantir agilidade ao usuário.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A data da última atualização da consulta é exibida de forma clara
                no resultado, garantindo transparência.
              </p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-warning">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Limitações
            </h2>
            <div className="rounded-xl border border-border bg-card p-5">
              <ul className="space-y-3">
                {[
                  "O BuscaCRECI não substitui os canais oficiais de validação do CRECI.",
                  "As informações exibidas podem conter divergências ou defasagens das fontes de origem.",
                  "Não nos responsabilizamos por decisões tomadas com base exclusivamente nas informações exibidas.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1 text-warning">⚠</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
