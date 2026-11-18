// Spike worker: XSD (xmllint-wasm) + Schematron (SaxonJS 2.7 browser runtime) off the main thread.
importScripts("./poly.js", "./SaxonJS2.rt.js");

const xsdFiles = [
  "CrossIndustryInvoice_100pD16B.xsd",
  "CrossIndustryInvoice_QualifiedDataType_100pD16B.xsd",
  "CrossIndustryInvoice_UnqualifiedDataType_100pD16B.xsd",
  "CrossIndustryInvoice_ReusableAggregateBusinessInformationEntity_100pD16B.xsd",
];

self.onmessage = async ({ data: { xml } }) => {
  const t0 = performance.now();
  const out = { env: { DOMParser: typeof DOMParser, document: typeof document } };
  try {
    const xmllint = await import("./index-browser.mjs");
    const xsd = await Promise.all(xsdFiles.map((f) => fetch(`./xsd/${f}`).then((r) => r.text())));
    const v = await xmllint.validateXML({
      xml: [{ fileName: "in.xml", contents: xml }],
      schema: [{ fileName: xsdFiles[0], contents: xsd[0] }],
      preload: xsdFiles.slice(1).map((f, i) => ({ fileName: f, contents: xsd[i + 1] })),
    });
    out.xsdValid = v.valid;
  } catch (e) {
    out.xsdError = String(e);
  }
  out.rules = [];
  for (const n of ["EN16931-CII-validation", "XRechnung-CII-validation"]) {
    try {
      const sef = await fetch(`./${n}.sef.json`).then((r) => r.json());
      const r = SaxonJS.transform(
        { stylesheetInternal: sef, sourceText: xml, destination: "serialized" },
        "sync",
      );
      for (const m of r.principalResult.matchAll(/<svrl:failed-assert\b[^>]*>/g)) {
        out.rules.push(
          (/id="([^"]+)"/.exec(m[0]) || [])[1] + ":" + (/flag="([^"]+)"/.exec(m[0]) || [])[1],
        );
      }
    } catch (e) {
      out.saxonError = String(e);
    }
  }
  out.ms = Math.round(performance.now() - t0);
  self.postMessage(out);
};
