"use client";

import { useState, useEffect } from "react";
import {
  CreciApiResponse,
  fetchUltimosCrecis,
} from "../repositories/creciRepository";

export default function UltimosCrecis() {
  const [crecis, setCrecis] = useState<CreciApiResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchList = async () => {
    setLoading(true);
    try {
      const data = await fetchUltimosCrecis();
      setCrecis(data);
    } catch (error) {
      console.error("Erro ao buscar últimos CRECIs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="min-h-screen pb-16 pt-28 sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Últimos CRECIs <span className="text-gradient">Consultados</span>
          </h1>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Veja as consultas mais recentes realizadas na plataforma.
          </p>
        </div>

        {/* Refresh button */}
        <div className="mb-6 flex justify-center">
          <button
            onClick={fetchList}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary hover:shadow-md disabled:opacity-60"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={loading ? "animate-spin" : ""}
            >
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            {loading ? "Atualizando..." : "Atualizar Lista"}
          </button>
        </div>

        {/* List */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="h-5 w-48 rounded-lg bg-secondary" />
                    <div className="h-4 w-32 rounded-lg bg-secondary" />
                  </div>
                  <div className="h-4 w-24 rounded-lg bg-secondary" />
                </div>
              </div>
            ))}
          </div>
        ) : crecis.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p className="text-sm text-muted">Nenhum CRECI encontrado.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {crecis.map((creci, index) => {
              const isAtivo = creci.status?.toLowerCase() === "ativo";
              return (
                <div
                  key={creci.creci || index}
                  className="animate-fade-in-up rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate text-base font-bold text-foreground">
                          {creci.name}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            isAtivo
                              ? "bg-success/10 text-success"
                              : "bg-error/10 text-error"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isAtivo ? "bg-success" : "bg-error"
                            }`}
                          />
                          {creci.status}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                        <span className="font-medium text-primary">
                          {creci.creci}
                        </span>
                        <span>
                          {creci.city}
                          {creci.state ? `, ${creci.state}` : ""}
                        </span>
                      </div>
                    </div>
                    {creci.data && (
                      <span className="flex-shrink-0 text-xs text-muted">
                        {new Date(creci.data).toLocaleString("pt-BR")}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
