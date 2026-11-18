// Minimal DOM for Saxon-JS 2.7 browser runtime inside a Web Worker (workers have no DOM).
// Bundle: npx esbuild poly-entry.js --bundle --format=iife --outfile=poly.js
import * as x from "@xmldom/xmldom";

const impl = new x.DOMImplementation();
Object.assign(self, {
  DOMParser: x.DOMParser,
  XMLSerializer: x.XMLSerializer,
  DOMImplementation: x.DOMImplementation,
  Node: x.Node,
  Document: x.Document,
  Element: x.Element,
  Attr: x.Attr,
  Text: x.Text,
  DocumentFragment: x.DocumentFragment,
  ProcessingInstruction: x.ProcessingInstruction,
  Comment: x.Comment,
  document: impl.createDocument(null, null, null),
});
self.window = self;
