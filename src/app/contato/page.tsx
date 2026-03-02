import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a equipe do Busca CRECI pelo Discord. Dúvidas, feedbacks e solicitações.",
  alternates: { canonical: "/contato" },
};

export default function Contato() {
  return (
    <div className="min-h-screen pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Fale Conosco
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Toda a comunicação com a equipe do{" "}
            <strong className="text-foreground">BuscaCRECI</strong> é feita
            exclusivamente via Discord.
          </p>
        </div>

        <div className="mt-10 rounded-xl border border-border bg-card p-8 text-center">
          <div className="mb-4 text-5xl">💬</div>
          <h2 className="mb-2 text-lg font-bold text-foreground">
            Comunidade no Discord
          </h2>
          <p className="mb-6 text-sm text-muted">
            Dúvidas, feedbacks, correções ou solicitações de remoção de dados.
          </p>
          <a
            href="https://discord.gg/B4pXbCd22b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3 font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
            </svg>
            Entrar no Discord
          </a>
        </div>

        <div className="mt-6 text-center text-xs text-muted">
          Tempo médio de resposta: menos de 24 horas
        </div>
      </div>
    </div>
  );
}