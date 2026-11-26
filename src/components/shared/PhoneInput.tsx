import { PHONE_COUNTRIES, getCountry, onlyDigits } from "@/lib/phone";
import { cn } from "@/lib/utils";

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
      <select
        aria-label={lang === "en" ? "Country code" : "Indicativo del país"}
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        className={cn(
          "shrink-0 cursor-pointer border-r bg-transparent pl-3 pr-1 text-sm font-medium outline-none",
          dark ? "border-background/20 [&>option]:text-foreground" : "border-input",
        )}
      >
        {PHONE_COUNTRIES.map((p) => (
          <option key={p.iso} value={p.iso}>
            {p.flag} +{p.dial} {p.name[lang]}
          </option>
        ))}
      </select>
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
          "min-w-0 flex-1 bg-transparent px-3 text-base outline-none",
          dark ? "placeholder:text-background/50" : "placeholder:text-muted-foreground",
        )}
      />
    </div>
  );
};

export default PhoneInput;
