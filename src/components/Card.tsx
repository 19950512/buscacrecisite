import React from "react";
import Image from "next/image";

type CardProps = {
  name: string;
  status: string;
  creci: string;
  city: string;
  state: string;
  phones: string[];
  emails: string[];
  address?: string;
  cpf?: string;
  photoUrl?: string;
};

const Card: React.FC<CardProps> = ({
  name,
  status,
  creci,
  city,
  state,
  phones,
  emails,
  address,
  cpf,
  photoUrl,
}) => {
  const isAtivo = status?.toLowerCase() === "ativo";
  const hasContactInfo =
    (phones && phones.length > 0) ||
    (emails && emails.length > 0) ||
    !!address ||
    !!cpf;

  return (
    <div className="animate-fade-in-up w-full overflow-hidden rounded-xl border border-border bg-card">
      {/* Header gradient bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-primary to-accent" />

      <div className="p-5 sm:p-6">
        {/* Profile Section */}
        <div className="flex items-start gap-4">
          <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 border-border">
            <Image
              src={photoUrl || "/user-default.jpg"}
              alt={name}
              className="object-cover"
              fill
              sizes="64px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-bold text-foreground sm:text-xl">
              {name}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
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
                {status}
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                {creci}
              </span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InfoItem
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            }
            label="Localização"
            value={`${city}, ${state}`}
          />
          {cpf && (
            <InfoItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              }
              label="CPF"
              value={cpf}
            />
          )}
          {address && (
            <InfoItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              }
              label="Endereço"
              value={address}
            />
          )}
        </div>

        {/* Contact Section */}
        {hasContactInfo && (phones.length > 0 || emails.length > 0) && (
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Contato
            </h3>
            <div className="flex flex-wrap gap-2">
              {phones.map((phone, i) => (
                <a
                  key={i}
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  📞 {phone}
                </a>
              ))}
              {emails.map((email, i) => (
                <a
                  key={i}
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  ✉️ {email}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg bg-secondary p-3">
      <div className="mt-0.5 text-muted">{icon}</div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm font-medium text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

export default Card;
