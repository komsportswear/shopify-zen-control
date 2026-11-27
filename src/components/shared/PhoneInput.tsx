import { PHONE_COUNTRIES, getCountry, onlyDigits } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

interface Props {
  id?: string;
  country: string;
  onCountryChange: (iso: string) => void;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  lang?: "es" | "en";
  /** "dark" para formularios sobre fondo oscuro. */
  tone?: "light" | "dark";
  placeholder?: string;
  className?: string;
}

const PhoneInput = ({ id, country, onCountryChange, value, onChange, invalid, lang = "es", tone = "light", placeholder, className }: Props) => {
  const c = getCountry(country);
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex h-12 w-full border focus-within:ring-2 focus-within:ring-accent",
        dark ? "bg-background/10 text-background" : "bg-background",
        invalid ? "border-destructive" : dark ? "border-background/20" : "border-input",
        className,
      )}
    >
      <Select value={country} onValueChange={onCountryChange}>
        <SelectTrigger
          aria-label={lang === "en" ? "Country code" : "Indicativo del país"}
          className={cn(
            "h-full w-auto shrink-0 gap-1 rounded-none border-0 border-r bg-transparent px-2.5 text-sm font-medium focus:outline-none focus:ring-0 focus-visible:ring-0",
            dark ? "border-background/20 text-background" : "border-input text-foreground",
          )}
        >
          <span className="whitespace-nowrap">
            {c.flag} +{c.dial}
          </span>
        </SelectTrigger>
        <SelectContent position="popper" align="start" className="max-h-72 rounded-none border-border">
          {PHONE_COUNTRIES.map((p) => (
            <SelectItem key={p.iso} value={p.iso} className="rounded-none py-2 text-sm">
              <span className="mr-1.5">{p.flag}</span>
              <span className="inline-block w-11">+{p.dial}</span>
              <span className="opacity-60">{p.name[lang]}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <input
        id={id}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={value}
        placeholder={placeholder ?? c.example}
        aria-invalid={invalid}
        maxLength={c.max + 6}
        onChange={(e) => onChange(e.target.value.replace(/[^\d\s()-]/g, "").slice(0, c.max + 6))}
        onBlur={() => onChange(onlyDigits(value) ? value.trim() : "")}
        className={cn(
          "w-0 min-w-0 flex-1 bg-transparent px-3 text-base outline-none",
          dark ? "placeholder:text-background/50" : "placeholder:text-muted-foreground",
        )}
      />
    </div>
  );
};

export default PhoneInput;
