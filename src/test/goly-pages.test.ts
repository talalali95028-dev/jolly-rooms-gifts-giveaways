import { describe, expect, it } from "vitest";
import { coinOffers, getMember, members, storeProducts } from "@/lib/goly-pages";
describe("Reference offers", () => {
  it("offers 550 coins at $0.99", () => {
    expect(coinOffers.find((o) => o.id === "small")).toEqual({
      id: "small",
      coins: 550,
      price: 0.99,
    });
  });
  it("matches the six illustrated product prices", () => {
    expect(storeProducts.map((p) => p.price)).toEqual([9.99, 19.99, 49.99, 14.99, 29.99, 99.99]);
  });
  it("resolves a distinct identity for every personal room", () => {
    expect(new Set(members.map((m) => m.id)).size).toBe(members.length);
    for (const m of members) expect(getMember(m.id)?.name).toBe(m.name);
    expect(getMember("missing")).toBeUndefined();
  });
});
