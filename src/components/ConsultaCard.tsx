import Image from "next/image";

interface ConsultaCardProps {
  creci: string;
  data: string;
  status: string;
  photoUrl: string;
}

const ConsultaCard: React.FC<ConsultaCardProps> = ({
  creci,
  data,
  status,
  photoUrl,
}) => {
  const isAtivo = status?.toLowerCase() === "ativo";

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-secondary p-3 transition-colors hover:bg-primary/5">
      <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg">
        <Image
          src={photoUrl || "/user-default.jpg"}
          alt={`Foto do corretor ${creci}`}
          className="object-cover"
          fill
          sizes="40px"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-semibold text-foreground">
            {creci}
          </span>
          <span
            className={`inline-flex h-1.5 w-1.5 flex-shrink-0 rounded-full ${
              isAtivo ? "bg-success" : "bg-error"
            }`}
          />
        </div>
        <p className="mt-0.5 text-xs text-muted">{data}</p>
      </div>
    </div>
  );
};

export default ConsultaCard;
