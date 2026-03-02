"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import SkeletonCard from "../components/SkeletonCard";
import Card from "../components/Card";
import ConsultaCard from "../components/ConsultaCard";
import { useUser } from "./contexts/UserContext";
import {
  checkCreciStatus,
  fetchCreciData,
  requestCreciData,
} from "./repositories/creciRepository";

interface CardData {
  name: string;
  status: string;
  creci: string;
  city: string;
  state: string;
  phones: string[];
  emails: string[];
  address: string;
  cpf: string;
  photoUrl: string;
}

export default function Home() {
  const [creci, setCreci] = useState("");
  const { creciQueries, addCreciQuery } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState<string | null>(null);
  const [responseMessageType, setResponseMessageType] = useState<
    "success" | "error" | "info" | null
  >(null);
  const [codigoSolicitacao, setCodigoSolicitacao] = useState<string | null>(
    null
  );
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [statusConsulta, setStatusConsulta] = useState<string | null>(null);
  const { data: session } = useSession();

  const removeEspacos = (str: string): string => str.replace(/\s+/g, "");

  const handleSearch = async () => {
    const creciFinal = removeEspacos(creci);
    const creciRegex = /^[A-Z]{2}\d{1,6}[FJ]$/i;

    if (!creciFinal || !creciRegex.test(creciFinal)) {
      setResponseMessage(
        "Formato inválido. Use o padrão: UF + número + tipo. Ex: RS12345F ou SP98765J"
      );
      setResponseMessageType("error");
      return;
    }

    setIsLoading(true);
    setResponseMessage(null);
    setCardData(null);
    setCodigoSolicitacao(null);
    setStatusConsulta(null);

    try {
      const { codigo_solicitacao } = await requestCreciData(creciFinal);

      if (!codigo_solicitacao) {
        setResponseMessage("Código de solicitação não retornado.");
        setResponseMessageType("error");
        setIsLoading(false);
        return;
      }

      setCodigoSolicitacao(codigo_solicitacao);
      setResponseMessage("Consulta enviada! Aguardando processamento...");
      setResponseMessageType("info");

      const checkInterval = setInterval(async () => {
        try {
          const statusData = await checkCreciStatus(codigo_solicitacao);
          setStatusConsulta(statusData.status);

          if (statusData.status === "FINALIZADO" && statusData.creciID !== "") {
            const respostaData = await fetchCreciData(statusData.creciID);

            if (respostaData.name) {
              setCardData(respostaData);
              setResponseMessage("Consulta finalizada com sucesso!");
              setResponseMessageType("success");

              if (session?.user?.email) {
                addCreciQuery(respostaData);
              }
            }
            clearInterval(checkInterval);
          } else if (
            statusData.status === "FINALIZADO" &&
            statusData.mensagem !== ""
          ) {
            setResponseMessage(statusData.mensagem);
            setResponseMessageType("error");
            clearInterval(checkInterval);
          }
        } catch {
          setResponseMessage("Erro ao buscar dados após solicitação.");
          setResponseMessageType("error");
          clearInterval(checkInterval);
        }
      }, 5000);
    } catch {
      setResponseMessage("Erro ao solicitar o CRECI. Tente novamente.");
      setResponseMessageType("error");
    }

    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleSearch();
    }
  };

  const statusSteps = [
    { key: "SOLICITADO", label: "Solicitado" },
    { key: "PROCESSANDO", label: "Processando" },
    { key: "FINALIZADO", label: "Finalizado" },
  ];

  const getStepIndex = (status: string | null) => {
    if (!status) return -1;
    return statusSteps.findIndex((s) => s.key === status);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/3 to-accent/3 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted">
              <span className="inline-block h-2 w-2 rounded-full bg-success animate-pulse" />
              API Open Source • Gratuito
            </div>

            {/* Title */}
            <h1 className="animate-fade-in-up-delay-1 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Consulte qualquer{" "}
              <span className="text-gradient">CRECI</span>
              <br className="hidden sm:block" />
              {" "}do Brasil
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-in-up-delay-2 mt-4 max-w-2xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg md:text-xl">
              Verifique informações de corretores e imobiliárias em todos os
              estados. Rápido, simples e transparente.
            </p>

            {/* Search Box */}
            <div className="animate-fade-in-up-delay-3 mt-8 w-full max-w-xl sm:mt-10">
              <div className="rounded-2xl border border-border bg-card p-2 shadow-lg transition-shadow focus-within:shadow-xl">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      className="w-full rounded-xl bg-secondary py-3.5 pl-10 pr-4 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/30 sm:text-lg"
                      placeholder="Digite o CRECI (ex: RS12345F)"
                      value={creci}
                      onChange={(e) => setCreci(e.target.value.toUpperCase())}
                      onKeyDown={handleKeyDown}
                      aria-label="Número do CRECI"
                    />
                  </div>
                  <button
                    onClick={handleSearch}
                    disabled={isLoading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed sm:px-8"
                  >
                    {isLoading ? (
                      <svg
                        className="h-5 w-5 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                    ) : (
                      "Buscar"
                    )}
                  </button>
                </div>
              </div>

              {/* Example */}
              <p className="mt-3 text-center text-xs text-muted">
                Formato: UF + Número + Tipo (F = Pessoa Física, J = Pessoa Jurídica)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Results */}
          <div className="lg:col-span-8">
            {/* Status Messages */}
            {responseMessage && (
              <div
                className={`mb-4 flex items-center gap-3 rounded-xl border p-4 ${
                  responseMessageType === "success"
                    ? "border-success/30 bg-success/10 text-success"
                    : responseMessageType === "error"
                    ? "border-error/30 bg-error/10 text-error"
                    : "border-primary/30 bg-primary/10 text-primary"
                }`}
              >
                {responseMessageType === "success" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                )}
                {responseMessageType === "error" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                )}
                {responseMessageType === "info" && (
                  <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                )}
                <span className="text-sm font-medium">{responseMessage}</span>
              </div>
            )}

            {/* Progress Steps */}
            {statusConsulta && !cardData && (
              <div className="mb-6 rounded-xl border border-border bg-card p-5">
                <div className="flex items-center justify-between">
                  {statusSteps.map((step, i) => {
                    const currentIdx = getStepIndex(statusConsulta);
                    const isActive = i <= currentIdx;
                    const isCurrent = i === currentIdx;
                    return (
                      <div key={step.key} className="flex flex-1 items-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                              isActive
                                ? "bg-primary text-white"
                                : "bg-secondary text-muted"
                            } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}
                          >
                            {isActive && i < currentIdx ? (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            ) : (
                              i + 1
                            )}
                          </div>
                          <span
                            className={`text-xs font-medium ${
                              isActive ? "text-foreground" : "text-muted"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                        {i < statusSteps.length - 1 && (
                          <div
                            className={`mx-2 h-0.5 flex-1 rounded ${
                              i < currentIdx ? "bg-primary" : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                {codigoSolicitacao && (
                  <p className="mt-4 text-center text-xs text-muted">
                    Código: <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-foreground">{codigoSolicitacao}</code>
                  </p>
                )}
              </div>
            )}

            {/* Skeleton Loading */}
            {isLoading && !cardData && <SkeletonCard />}

            {/* Result Card */}
            {cardData && (
              <Card
                name={cardData.name}
                status={cardData.status}
                creci={cardData.creci}
                city={cardData.city}
                state={cardData.state}
                phones={cardData.phones}
                emails={cardData.emails}
                address={cardData.address}
                cpf={cardData.cpf}
                photoUrl={cardData.photoUrl}
              />
            )}

            {/* Features - shown when no results */}
            {!cardData && !isLoading && !responseMessage && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    ),
                    title: "Rápido",
                    desc: "Resultados em segundos com consulta sob demanda",
                  },
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    ),
                    title: "Confiável",
                    desc: "Dados dos sites oficiais dos CRECIs estaduais",
                  },
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    ),
                    title: "Open Source",
                    desc: "Código aberto, transparente e mantido pela comunidade",
                  },
                ].map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border bg-card p-5 text-center transition-shadow hover:shadow-md"
                  >
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {feature.icon}
                    </div>
                    <h3 className="mb-1 text-sm font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar - My Queries */}
          {creciQueries.length > 0 && (
            <aside className="lg:col-span-4">
              <div className="sticky top-20 rounded-xl border border-border bg-card p-4">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 8v4l3 3" />
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  Minhas consultas
                  <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    {creciQueries.length}
                  </span>
                </h2>
                <div className="max-h-[60vh] space-y-2 overflow-y-auto pr-1">
                  {creciQueries.map((query, index) => (
                    <ConsultaCard
                      key={index}
                      status={query.status}
                      data={query.data}
                      creci={query.creci}
                      photoUrl={query.photoUrl}
                    />
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}
