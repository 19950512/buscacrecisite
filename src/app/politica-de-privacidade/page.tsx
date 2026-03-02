import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade do Busca CRECI. Transparência sobre armazenamento e uso de dados.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function Privacidade() {
  return (
    <div className="min-h-screen pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-muted">
            Última atualização: Janeiro de 2025
          </p>
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted">
              O <strong className="text-foreground">BuscaCRECI</strong> respeita
              sua privacidade. Nosso compromisso é garantir a transparência sobre
              o uso de informações consultadas e os dados técnicos envolvidos no
              funcionamento do serviço.
            </p>
          </section>

          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
              Armazenamento Temporário
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Quando um CRECI é consultado, os dados públicos retornados são
              armazenados temporariamente por até 3 meses para evitar sobrecarga
              nas fontes oficiais e garantir performance. A data da última
              atualização é exibida ao usuário.
            </p>
            <div className="mt-3 rounded-lg bg-success/10 p-3">
              <p className="text-xs font-medium text-success">
                ✓ Nenhuma informação é vendida ou compartilhada com terceiros.
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Cookies e Informações Técnicas
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Utilizamos cookies estritamente necessários para funcionalidades
              básicas e segurança. Registramos IP, navegador e data/hora da
              consulta unicamente para auditoria e combate a abusos.
            </p>
          </section>

          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Remoção de Dados
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Caso deseje que uma consulta armazenada temporariamente seja
              removida antes do prazo padrão, entre em contato conosco pelo{" "}
              <Link
                href="https://discord.gg/B4pXbCd22b"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                Discord
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
