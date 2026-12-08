import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const route = (name: string) =>
  readFileSync(resolve(process.cwd(), "src/routes", `${name}.tsx`), "utf8");

describe("route branding", () => {
  it.each([
    "__root",
    "index",
    "about",
    "auth",
    "authors",
    "contact",
    "free-models",
    "models",
    "playground",
    "white-label",
    "docs.$slug",
    "_app/admin",
    "_app/keys",
    "_app/settings",
  ])("uses connectioncode.xyz in %s without the old display name", (name) => {
    const source = route(name);
    expect(source).toContain("connectioncode.xyz");
    expect(source).not.toContain("Authority Labs");
    expect(source).not.toContain("000 Labs");
  });

  it.each(["cookie-policy", "data-policy", "privacy", "terms"])(
    "brands the service while preserving legal contacts in %s",
    (name) => {
      const source = route(name);
      expect(source).toContain("connectioncode.xyz API Gateway");
      expect(source).toContain("000 Labs (&quot;we&quot;");
      expect(source).toContain('href="https://connectioncode.xyz"');
      expect(source).not.toContain("authoritylabs.xyz");
      expect(source).not.toContain("Authority Labs");
      expect(source).not.toContain("https://000labs.xyz");
      expect(source).toContain("mailto:admin@000labs.xyz");
    },
  );

  it("keeps the legacy provider filter while presenting the new brand", () => {
    const source = route("authors");
    expect(source).toContain("search={{ author: author.name }}");
    expect(source).toContain('counts.set("000Labs", 0)');
    expect(source).toContain('? "connectioncode.xyz" : author.name');
    expect(source).toContain('aria-hidden="true">CC</span>');
    expect(source).not.toContain("/000labs-logoi.png");
    expect(route("contact")).toContain("mailto:hello@000labs.com");
  });
});
