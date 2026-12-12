import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Guards the committed validator assets (scripts/build-validator.mjs → public/validator).
const dir = path.resolve(__dirname, "../../../public/validator");
const cfg = JSON.parse(fs.readFileSync(path.join(dir, "scenarios.json"), "utf8")) as {
  xsd: Record<string, { base: string; main: string; preload: string[] }>;
  scenarios: { name: string; kind: string; customizationId: string; sefs: string[] }[];
};

describe("validator assets", () => {
  it("has the XRechnung 3.0 profiles and plain EN 16931 for UBL and CII", () => {
    const ids = new Set(cfg.scenarios.map((s) => `${s.kind}|${s.customizationId}`));
    for (const kind of ["ubl-invoice", "cii"]) {
      expect(ids).toContain(
        `${kind}|urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0`,
      );
      expect(ids).toContain(`${kind}|urn:cen.eu:en16931:2017`);
    }
    expect(cfg.scenarios.length).toBe(11);
  });

  it("every scenario uses only compiled Schematron files that exist (no report XSLs)", () => {
    for (const s of cfg.scenarios) {
      expect(s.sefs.length).toBeGreaterThan(0);
      for (const f of s.sefs) {
        expect(f).toMatch(/^(EN16931|XRechnung)-(UBL|CII)-validation\.sef\.json$/);
        expect(fs.existsSync(path.join(dir, f)), f).toBe(true);
      }
    }
  });

  it("every XSD referenced by the manifest is present", () => {
    for (const m of Object.values(cfg.xsd)) {
      for (const f of [m.main, ...m.preload]) {
        expect(fs.existsSync(path.join(dir, m.base, f)), `${m.base}/${f}`).toBe(true);
      }
    }
  });

  it("ships the runtime files the worker and the page load", () => {
    for (const f of [
      "worker.js",
      "poly.js",
      "SaxonJS2.rt.js",
      "SAXONJS-LICENSE.txt",
      "xmllint/index-browser.mjs",
      "xmllint/xmllint-browser.mjs",
      "xmllint/xmllint.wasm",
    ]) {
      expect(fs.existsSync(path.join(dir, f)), f).toBe(true);
    }
  });
});
