import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DOC_CONTENT } from "@/components/docs/content";
import { API_BASE_URL, SITE_URL } from "@/lib/origin";

describe("public URL consumers", () => {
  it("renders the retry example with the canonical API base and existing key name", () => {
    const Errors = DOC_CONTENT.errors;
    const html = renderToStaticMarkup(<Errors />);
    const text = html.replace(/<[^>]*>/g, "");
    expect(text).toContain(API_BASE_URL);
    expect(text).toContain("000_LABS_API_KEY");
    expect(text).toContain("max_retries=5");
    expect(text).not.toContain("api.000labs.xyz");
  });

  it("keeps checkout success and cancellation redirects on the canonical site", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/routes/api/billing.checkout.ts"),
      "utf8",
    );
    expect(source).toContain('import { SITE_URL } from "@/lib/origin"');
    expect(source).toContain('name: "connectioncode.xyz credits"');
    expect(source).toContain("success_url: `${SITE_URL}/credits?checkout=success`");
    expect(source).toContain("cancel_url: `${SITE_URL}/credits?checkout=cancel`");
    expect(new URL("/credits?checkout=success", SITE_URL).href).toBe(
      "https://connectioncode.xyz/credits?checkout=success",
    );
    expect(new URL("/credits?checkout=cancel", SITE_URL).href).toBe(
      "https://connectioncode.xyz/credits?checkout=cancel",
    );
  });
});
