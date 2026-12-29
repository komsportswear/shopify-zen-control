import { useEffect, useRef } from "react";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import type { CatalogHandoff, CatalogKind } from "@/lib/salesReps";
import { cn } from "@/lib/utils";

interface Props { handoff: CatalogHandoff; kind: CatalogKind; language?: "es" | "en"; dark?: boolean }
const CatalogNextStep = ({ handoff, kind, language = "es", dark = false }: Props) => {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => { panel.current?.scrollIntoView({ block: "start", behavior: "instant" }); }, []);
  const en = language === "en";
  const title = en ? "Final step: get the private-label catalog" : `Último paso: recibe ${kind === "distribuidores" ? "tu catálogo mayorista" : kind === "personalizados" ? "el catálogo de personalizados" : "el catálogo de maquila"}`;
  return (
    <div ref={panel} role="status" className={cn("scroll-mt-24 w-full border p-6 text-center sm:p-10", dark ? "border-background/20 bg-background/10 text-background backdrop-blur-xl" : "border-border bg-kom-surface")}>
      <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
        <span>{en ? "Request sent" : "Solicitud enviada"}</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
        <span className="text-accent">{en ? "Catalog on WhatsApp" : "Catálogo por WhatsApp"}</span>
      </div>
      <h3 className="mt-6 text-2xl font-bold leading-tight sm:text-3xl">{title}</h3>
      <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-background/80" : "text-muted-foreground")}>
        {en ? `${handoff.rep.name} is your sales advisor. Message her on WhatsApp to receive the full catalog and move your project forward.` : `${handoff.rep.name} es tu asesora asignada. Escríbele por WhatsApp para recibir el catálogo completo ${kind === "distribuidores" ? "con precios y condiciones" : "y avanzar con tu cotización"}.`}
      </p>
      <Button asChild variant="kom" size="lg" className="mt-7 h-auto min-h-14 rounded-none w-full whitespace-normal px-4 py-4 text-base leading-snug">
        <a href={handoff.url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("click_whatsapp", { source: kind, language, asesora_asignada: handoff.rep.name, intent: "catalog" })}>
          <MessageCircle className="mr-2 h-5 w-5 shrink-0" />
          {en ? "GET CATALOG ON WHATSAPP" : "RECIBIR CATÁLOGO POR WHATSAPP"}
        </a>
      </Button>
      <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-background/80" : "text-muted-foreground")}>
        {en ? "Your message is ready. Just tap Send in WhatsApp." : "Tu mensaje ya va listo, solo debes enviarlo en WhatsApp."}
      </p>
    </div>
  );
};
export default CatalogNextStep;
