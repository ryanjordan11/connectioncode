import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { meta } from "../components/PageHeader";
import { ALL_DOC_PAGES } from "../lib/docs-nav";

describe("documentation branding", () => {
  it("brands page titles and social metadata", () => {
    const result = meta("Guide", "Description");
    expect(result.meta).toContainEqual({ title: "Guide — connectioncode.xyz" });
    expect(result.meta).toContainEqual({
      property: "og:title",
      content: "Guide — connectioncode.xyz",
    });
  });

  it("uses the new brand in navigation descriptions", () => {
    expect(ALL_DOC_PAGES.find((page) => page.slug === "quickstart")?.description).toContain(
      "connectioncode.xyz",
    );
    expect(JSON.stringify(ALL_DOC_PAGES)).not.toContain("Authority Labs");
    expect(JSON.stringify(ALL_DOC_PAGES)).not.toContain("000 Labs");
  });

  it("updates documentation display names without changing API examples", () => {
    const source = readFileSync(resolve(process.cwd(), "src/components/docs/content.tsx"), "utf8");
    expect(source).toContain("connectioncode.xyz");
    expect(source).not.toContain("Authority Labs");
    expect(source).not.toContain("000 Labs");
    expect(source).toContain('"owned_by": "000labs"');
    expect(source).toContain('desc: "Always 000labs."');
    expect(source).toContain("000_LABS_API_KEY");
    expect(source).toContain("sk-000-");
    expect(source).not.toContain("https://api.000labs.xyz/v1");
    expect(source).not.toMatch(/https?:\/\/[^\s"'`]+\/v1/);
    expect(source).toContain(
      'base_url="${API_BASE_URL}", api_key=os.environ.get("000_LABS_API_KEY"), max_retries=5',
    );
  });
});
