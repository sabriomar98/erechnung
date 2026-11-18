# Sprint 0 spikes (reproducible, not shipped)

Assets are not committed (licences / size). To reproduce, fetch into a scratch dir:

- KoSIT config: `https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/download/v2026-08-31/xrechnung-3.0.2-validator-configuration-2026-08-31.zip`
- KoSIT reference validator: `https://github.com/itplr-kosit/validator/releases/download/v1.6.3/validator-1.6.3-standalone.jar`
- Test suite: `git clone https://github.com/itplr-kosit/xrechnung-testsuite`
- SaxonJS 2.7 browser runtime: `https://downloads.saxonica.com/SaxonJS/2/SaxonJS-2.7.zip`

Compile rules: `npx xslt3 -xsl:<rule>.xsl -export:<rule>.sef.json -nogo -relocate:on`

| Script                                | What it proves                                                                                                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validate.mjs <cfg> <sef-dir> <xml…>` | XSD (xmllint-wasm) + Schematron (Saxon-JS SEF) → rule IDs. 86/86 testsuite files identical to KoSIT 1.6.3 (codes + levels, after scenario `customLevel`).               |
| `einvoice.mjs <invoice.json> <out>`   | `@e-invoice-eu/core` generates XRechnung CII/UBL + Factur-X EN16931; pdf-lib extracts embedded XML; fast-xml-parser normalizes UBL + CII.                               |
| `browser/`                            | Saxon-JS 2.7 + xmllint-wasm inside a real Web Worker. Needs `@xmldom/xmldom` polyfill (`poly-entry.js`, bundled with esbuild to `poly.js`) because workers have no DOM. |
