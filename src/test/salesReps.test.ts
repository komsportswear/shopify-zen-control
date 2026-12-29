import { describe, expect, it, vi } from "vitest";
import { catalogUrl, salesReps, selectSalesRep, submitWithRep } from "@/lib/salesReps";

describe("reparto de asesoras y catálogo", () => {
  it("asigna la misma porción del rango aleatorio a cada una de las tres asesoras", () => {
    const counts = [0, 0, 0];
    for (let i = 0; i < 300; i++) counts[salesReps.indexOf(selectSalesRep(() => (i + 0.5) / 300))]++;
    expect(counts).toEqual([100, 100, 100]);
    expect(selectSalesRep(() => 0)).toBe(salesReps[0]);
    expect(selectSalesRep(() => 0.999999)).toBe(salesReps[2]);
  });
  it("no entrega el enlace hasta que termina el envío y registra la misma asesora", async () => {
    let finish!: () => void;
    const sender = vi.fn(() => new Promise<void>((resolve) => { finish = resolve; }));
    let ready = false;
    const result = submitWithRep({ name: "Ana" }, salesReps[1], "personalizados", sender).then((value) => { ready = true; return value; });
    await Promise.resolve();
    expect(ready).toBe(false);
    expect(sender).toHaveBeenCalledWith({ name: "Ana", asesora_asignada: "Angie Andrade" });
    finish();
    expect((await result).url).toContain("wa.me/573125808450");
  });
  it("no devuelve un paso final si el envío falla", async () => {
    await expect(submitWithRep({ name: "Ana" }, salesReps[0], "distribuidores", async () => { throw new Error("offline"); })).rejects.toThrow("offline");
  });
  it.each(["distribuidores", "personalizados", "white-label"] as const)("incluye los datos y destinatario correctos para %s", (kind) => {
    for (const rep of salesReps) {
      const url = new URL(catalogUrl(rep, kind, { name: "Ana & Juan", email: "ana@example.com", products: "Jerseys", quantity_range: "50–199" }));
      expect(url.pathname).toBe(`/${rep.phone}`);
      expect(url.searchParams.get("text")).toContain("Nombre: Ana & Juan");
      expect(url.searchParams.get("text")).toContain("Cantidad: 50–199");
      expect(url.searchParams.get("text")).toContain("catálogo");
    }
  });
  it("prepara el mensaje en inglés para white labelling", () => {
    const url = new URL(catalogUrl(salesReps[2], "white-label", { name: "Alex", company: "Cycling Co", country: "USA" }, "en"));
    expect(url.searchParams.get("text")).toContain("private-label catalog");
    expect(url.searchParams.get("text")).toContain("Company / team: Cycling Co");
  });
});
