import { describe, expect, it } from "vitest";
import { DOMAIN_IDENTITIES } from "../domain-identity";
import { DOMAINS } from "../data";
import { KNOWLEDGE_DOMAINS } from "../knowledge-continuum";
import { COVERAGE_DOMAIN_META } from "../knowledge-continuum-coverage-meta";
import { KNOWLEDGE_DOMAINS as ENGINE_DOMAINS, PSYCHOLOGY_METHODS } from "../new-domains";

describe("published domain identity", () => {
  it("keeps portal, learning and graph identities in one-to-one correspondence", () => {
    const ids = DOMAIN_IDENTITIES.map((domain) => domain.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(DOMAINS.map((domain) => domain.id)).toEqual(ids);
    expect(Object.keys(KNOWLEDGE_DOMAINS).sort()).toEqual([...ids].sort());
    expect(Object.keys(COVERAGE_DOMAIN_META).sort()).toEqual(
      DOMAIN_IDENTITIES.map((domain) => domain.graphId).sort()
    );
    for (const domain of DOMAIN_IDENTITIES) {
      expect(COVERAGE_DOMAIN_META[domain.graphId].href).toBe(`/${domain.id}`);
    }
  });

  it("distinguishes partial engine extensions from complete domain homes", () => {
    expect(PSYCHOLOGY_METHODS.kind).toBe("extension");
    for (const [id, config] of Object.entries(ENGINE_DOMAINS)) {
      expect(DOMAIN_IDENTITIES.some((domain) => domain.id === id)).toBe(true);
      expect(config.domain).toBe(id);
    }
  });
});
