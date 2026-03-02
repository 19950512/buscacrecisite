import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça o Busca CRECI: uma API open-source para consulta de corretores e imobiliárias registrados no CRECI em todo o Brasil.",
  alternates: { canonical: "/sobre" },
};

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
    title: "Consulta sob demanda",
    desc: "A API consulta os sites oficiais apenas quando o usuário solicita, evitando sobrecarga.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Transparência total",
    desc: "A data da última verificação é exibida em cada resultado para manter a confiança.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Open Source",
    desc: "Código aberto no GitHub. Qualquer pessoa pode contribuir, sugerir ou auditar.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Cache inteligente",
    desc: "Consultas são armazenadas por até 3 meses para performance, evitando requisições repetidas.",
  },
];

const dataPoints = [
  "Nome completo do corretor",
  "Situação do registro (ativo/inativo)",
  "Número do CRECI",
  "Estado e cidade de atuação",
];

export default function Sobre() {
  return (
    <div className="min-h-screen pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Sobre o <span className="text-gradient">BuscaCRECI</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Uma API open-source para consultar informações de corretores e
            imobiliárias registrados no CRECI em todo o Brasil.
          </p>
        </div>

        {/* Problem & Solution */}
        <div className="mb-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-error/10 text-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <h2 className="mb-2 text-lg font-bold text-foreground">O Problema</h2>
            <p className="text-sm leading-relaxed text-muted">
              A ausência de uma API oficial do CRECI torna a validação de
              corretores lenta e fragmentada. Cada estado tem um site diferente,
              com formatos variados e informações descentralizadas.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2 className="mb-2 text-lg font-bold text-foreground">A Solução</h2>
            <p className="text-sm leading-relaxed text-muted">
              Uma API unificada que consulta em tempo real os sites oficiais dos
              CRECIs estaduais sob demanda, com cache inteligente de até 3 meses
              para performance.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h2 className="mb-6 text-center text-xl font-bold text-foreground sm:text-2xl">
            Como funciona
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {f.icon}
                </div>
                <div>
                  <h3 className="mb-1 font-semibold text-foreground">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Points */}
        <div className="mb-12 rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-bold text-foreground">
            Dados disponíveis
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {dataPoints.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-muted">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-success">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">
            Nenhuma consulta é feita automaticamente. Isso garante respeito às
            infraestruturas oficiais e ética no uso dos dados.
          </p>
        </div>

        {/* Contribute */}
        <div className="mb-12 rounded-xl border border-primary/20 bg-primary/5 p-6">
          <h2 className="mb-3 text-lg font-bold text-foreground">
            Como contribuir
          </h2>
          <ul className="space-y-2">
            {[
              "Reportando problemas ou sugerindo melhorias no GitHub",
              "Contribuindo com código ou documentação",
              "Divulgando o projeto para o setor imobiliário",
              "Participando das discussões no Discord",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted">
                <span className="mt-1 text-primary">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-3">
          {[
            {
              href: "https://github.com/19950512/buscacreci",
              label: "GitHub",
              icon: "🔗",
            },
            {
              href: "https://discord.gg/B4pXbCd22b",
              label: "Discord",
              icon: "💬",
            },
            {
              href: "https://buscacreci.com.br",
              label: "Site Oficial",
              icon: "🌐",
            },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-all hover:border-primary hover:shadow-md"
            >
              {link.icon} {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}