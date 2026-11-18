import { classifyProfile } from "./profile";
import type { Address, Attachment, Invoice, Line, Party } from "./types";
import { arr, attr, compact, one, txt, type Node } from "./xml";

function address(a: Node): Address | undefined {
  if (!a) return undefined;
  const lines = [
    txt(a.StreetName),
    txt(a.AdditionalStreetName),
    ...arr(a.AddressLine).map((l: Node) => txt(l.Line)),
  ].filter(Boolean) as string[];
  return compact({
    lines,
    postcode: txt(a.PostalZone),
    city: txt(a.CityName),
    subdivision: txt(a.CountrySubentity),
    country: txt(a.Country?.IdentificationCode),
  });
}

function party(p: Node): Party {
  if (!p) return {};
  const schemes = arr(p.PartyTaxScheme);
  const vat = schemes.find((s: Node) => txt(s.TaxScheme?.ID) === "VAT");
  const other = schemes.find((s: Node) => txt(s.TaxScheme?.ID) !== "VAT");
  const endpoint = p.EndpointID;
  const contact = p.Contact;
  return (
    compact<Party>({
      name: txt(p.PartyLegalEntity?.RegistrationName) ?? txt(p.PartyName?.Name),
      tradingName: txt(p.PartyName?.Name),
      address: address(p.PostalAddress),
      vatId: txt(vat?.CompanyID),
      taxNumber: txt(other?.CompanyID),
      legalId: txt(p.PartyLegalEntity?.CompanyID),
      electronicAddress: txt(endpoint)
        ? { value: txt(endpoint)!, scheme: attr(endpoint, "schemeID") }
        : undefined,
      contact: contact
        ? compact({
            name: txt(contact.Name),
            phone: txt(contact.Telephone),
            email: txt(contact.ElectronicMail),
          })
        : undefined,
    }) ?? {}
  );
}

function line(l: Node, isCredit: boolean): Line {
  const qty = isCredit ? l.CreditedQuantity : l.InvoicedQuantity;
  const tax = l.Item?.ClassifiedTaxCategory;
  return (
    compact<Line>({
      id: txt(l.ID),
      name: txt(l.Item?.Name),
      description: txt(l.Item?.Description),
      sellerItemId: txt(l.Item?.SellersItemIdentification?.ID),
      note: arr(l.Note).map(txt).filter(Boolean).join("\n"),
      quantity: txt(qty),
      unitCode: attr(qty, "unitCode"),
      netPrice: txt(l.Price?.PriceAmount),
      baseQuantity: txt(l.Price?.BaseQuantity),
      lineNet: txt(l.LineExtensionAmount),
      vatCategory: txt(tax?.ID),
      vatRate: txt(tax?.Percent),
      period: l.InvoicePeriod
        ? compact({ start: txt(l.InvoicePeriod.StartDate), end: txt(l.InvoicePeriod.EndDate) })
        : undefined,
    }) ?? {}
  );
}

export function mapUbl(root: Node, kind: "invoice" | "creditNote"): Invoice {
  const isCredit = kind === "creditNote";
  const currency = txt(root.DocumentCurrencyCode);
  // BT-110 is the TaxTotal in document currency (a second one may carry BT-111 in tax currency).
  const taxTotals = arr(root.TaxTotal);
  const mainTax =
    taxTotals.find((t: Node) => attr(t.TaxAmount, "currencyID") === currency) ?? taxTotals[0];
  const lmt = root.LegalMonetaryTotal ?? {};
  const means = arr(root.PaymentMeans);
  const firstMeans = means[0];

  const attachments: Attachment[] = arr(root.AdditionalDocumentReference).map((d: Node) => {
    const bin = d.Attachment?.EmbeddedDocumentBinaryObject;
    return {
      id: txt(d.ID),
      description: txt(d.DocumentDescription),
      filename: attr(bin, "filename"),
      mimeType: attr(bin, "mimeCode"),
      uri: txt(d.Attachment?.ExternalReference?.URI),
      hasContent: Boolean(txt(bin)),
    };
  });

  return {
    syntax: "UBL",
    profile: classifyProfile(txt(root.CustomizationID)),
    kind,
    typeCode: txt(isCredit ? root.CreditNoteTypeCode : root.InvoiceTypeCode),
    number: txt(root.ID),
    issueDate: txt(root.IssueDate),
    dueDate: txt(root.DueDate) ?? txt(arr(root.PaymentMeans)[0]?.PaymentDueDate),
    currency,
    buyerReference: txt(root.BuyerReference),
    orderReference: txt(root.OrderReference?.ID),
    contractReference: txt(root.ContractDocumentReference?.ID),
    projectReference: txt(root.ProjectReference?.ID),
    precedingInvoice: txt(one(root.BillingReference)?.InvoiceDocumentReference?.ID),
    deliveryDate: txt(root.Delivery?.ActualDeliveryDate),
    period: root.InvoicePeriod
      ? compact({ start: txt(root.InvoicePeriod.StartDate), end: txt(root.InvoicePeriod.EndDate) })
      : undefined,
    notes: arr(root.Note).map(txt).filter(Boolean) as string[],
    seller: party(root.AccountingSupplierParty?.Party),
    buyer: party(root.AccountingCustomerParty?.Party),
    payee: root.PayeeParty ? party(root.PayeeParty) : undefined,
    delivery: root.Delivery
      ? compact({
          name: txt(root.Delivery.DeliveryParty?.PartyName?.Name),
          address: address(root.Delivery.DeliveryLocation?.Address),
        })
      : undefined,
    lines: arr(isCredit ? root.CreditNoteLine : root.InvoiceLine).map((l: Node) =>
      line(l, isCredit),
    ),
    allowancesCharges: arr(root.AllowanceCharge).map((a: Node) => ({
      isCharge: txt(a.ChargeIndicator) === "true",
      amount: txt(a.Amount),
      reason: txt(a.AllowanceChargeReason) ?? txt(a.AllowanceChargeReasonCode),
      vatCategory: txt(one(a.TaxCategory)?.ID),
      vatRate: txt(one(a.TaxCategory)?.Percent),
    })),
    vat: arr(mainTax?.TaxSubtotal).map((s: Node) => ({
      category: txt(s.TaxCategory?.ID),
      rate: txt(s.TaxCategory?.Percent),
      taxable: txt(s.TaxableAmount),
      tax: txt(s.TaxAmount),
      exemptionReason: txt(s.TaxCategory?.TaxExemptionReason),
    })),
    totals:
      compact({
        lineNet: txt(lmt.LineExtensionAmount),
        allowances: txt(lmt.AllowanceTotalAmount),
        charges: txt(lmt.ChargeTotalAmount),
        taxExclusive: txt(lmt.TaxExclusiveAmount),
        taxTotal: txt(mainTax?.TaxAmount),
        taxInclusive: txt(lmt.TaxInclusiveAmount),
        prepaid: txt(lmt.PrepaidAmount),
        rounding: txt(lmt.PayableRoundingAmount),
        payable: txt(lmt.PayableAmount),
      }) ?? {},
    payment: {
      meansCode: txt(firstMeans?.PaymentMeansCode),
      meansText: attr(firstMeans?.PaymentMeansCode, "name"),
      remittance: txt(firstMeans?.PaymentID),
      accounts: means
        .map((m: Node) =>
          m.PayeeFinancialAccount
            ? compact({
                iban: txt(m.PayeeFinancialAccount.ID),
                name: txt(m.PayeeFinancialAccount.Name),
                bic: txt(m.PayeeFinancialAccount.FinancialInstitutionBranch?.ID),
              })
            : undefined,
        )
        .filter((a) => a !== undefined),
      mandate: txt(firstMeans?.PaymentMandate?.ID),
      debitedAccount: txt(firstMeans?.PaymentMandate?.PayerFinancialAccount?.ID),
      terms: arr(root.PaymentTerms)
        .flatMap((p: Node) => arr(p.Note).map(txt))
        .filter(Boolean)
        .join("\n"),
    },
    attachments,
  };
}
