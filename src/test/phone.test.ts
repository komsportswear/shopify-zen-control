import { describe, it, expect } from "vitest";
import { validatePhone, toE164 } from "@/lib/phone";

describe("phone", () => {
  it("Colombia exige 10 dígitos que empiecen por 3", () => {
    expect(validatePhone("CO", "310 123 4587")).toBeNull();
    expect(validatePhone("CO", "6012345678")).toBe("prefix");
    expect(validatePhone("CO", "31012345")).toBe("length");
  });
  it("rechaza números falsos", () => {
    expect(validatePhone("CO", "3333333333")).toBe("fake");
    expect(validatePhone("US", "1234567890")).toBe("fake");
  });
  it("normaliza a E.164 aunque peguen el indicativo", () => {
    expect(toE164("CO", "310-123-4587")).toBe("+573101234587");
    expect(toE164("CO", "+57 310 123 4587")).toBe("+573101234587");
  });
});
