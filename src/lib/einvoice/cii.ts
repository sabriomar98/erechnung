import { classifyProfile } from "./profile";
import type { Address, Invoice, Line, Party } from "./types";
import { arr, attr, compact, one, txt, type Node } from "./xml";

/** CII dates: format 102 = yyyyMMdd → ISO; 610 (yyyyMM) and others are returned as-is. */
export function ciiDate(node: Node): string | undefined {
  const dts = node?.DateTimeString ?? node;
  const s = txt(dts);
  if (!s) return undefined;
  const format = attr(dts, "format");
  if ((format === "102" || !format) && /^\d{8}$/.test(s)) {
    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  }
  return s;
}

function address(a: Node): Address | undefined {
  if (!a) return undefined;
  return compact({
    lines: [txt(a.LineOne), txt(a.LineTwo), txt(a.LineThree)].filter(Boolean) as string[],
    postcode: txt(a.PostcodeCode),
    city: txt(a.CityName),
    subdivision: txt(a.CountrySubDivisionName),
    country: txt(a.CountryID),
  });
}

function party(p: Node): Party {
  if (!p) return {};
  const regs = arr(p.SpecifiedTaxRegistration);
  const reg = (scheme: string) =>
    txt(regs.find((r: Node) => attr(r.ID, "schemeID") === scheme)?.ID);
  const uri = p.URIUniversalCommunication?.URIID;
  const c = one(p.DefinedTradeContact);
  return (
    compact<Party>({
      name: txt(p.Name),
      tradingName: txt(p.SpecifiedLegalOrganization?.TradingBusinessName),
      address: address(p.PostalTradeAddress),
      vatId: reg("VA"),
      taxNumber: reg("FC"),
      legalId: txt(p.SpecifiedLegalOrganization?.ID),
      electronicAddress: txt(uri) ? { value: txt(uri)!, scheme: attr(uri, "schemeID") } : undefined,
      contact: c
        ? compact({
            name: txt(c.PersonName) ?? txt(c.DepartmentName),
            phone: txt(c.TelephoneUniversalCommunication?.CompleteNumber),
            email: txt(c.EmailURIUniversalCommunication?.URIID),
          })
        : undefined,
    }) ?? {}
  );
}

function line(l: Node): Line {
  const agreement = l.SpecifiedLineTradeAgreement ?? {};
  const settlement = l.SpecifiedLineTradeSettlement ?? {};
  const tax = one(settlement.ApplicableTradeTax);
  const qty = l.SpecifiedLineTradeDelivery?.BilledQuantity;
  const period = settlement.BillingSpecifiedPeriod;
  return (
    compact<Line>({
      id: txt(l.AssociatedDocumentLineDocument?.LineID),
      name: txt(l.SpecifiedTradeProduct?.Name),
      description: txt(l.SpecifiedTradeProduct?.Description),
      sellerItemId: txt(l.SpecifiedTradeProduct?.SellerAssignedID),
      note: arr(l.AssociatedDocumentLineDocument?.IncludedNote)
        .map((n: Node) => txt(n.Content))
        .filter(Boolean)
        .join("\n"),
      quantity: txt(qty),
      unitCode: attr(qty, "unitCode"),
      netPrice: txt(agreement.NetPriceProductTradePrice?.ChargeAmount),
      baseQuantity: txt(agreement.NetPriceProductTradePrice?.BasisQuantity),
      lineNet: txt(settlement.SpecifiedTradeSettlementLineMonetarySummation?.LineTotalAmount),
      vatCategory: txt(tax?.CategoryCode),
      vatRate: txt(tax?.RateApplicablePercent),
      period: period
        ? compact({
            start: ciiDate(period.StartDateTime),
            end: ciiDate(period.EndDateTime),
          })
        : undefined,
    }) ?? {}
  );
}

export function mapCii(root: Node): Invoice {
  const doc = root.ExchangedDocument ?? {};
  const tx = root.SupplyChainTradeTransaction ?? {};
  const agreement = tx.ApplicableHeaderTradeAgreement ?? {};
  const delivery = tx.ApplicableHeaderTradeDelivery ?? {};
  const settlement = tx.ApplicableHeaderTradeSettlement ?? {};
  const sum = settlement.SpecifiedTradeSettlementHeaderMonetarySummation ?? {};
  const currency = txt(settlement.InvoiceCurrencyCode);
  const taxTotals = arr(sum.TaxTotalAmount);
  const taxTotal = taxTotals.find((t: Node) => attr(t, "currencyID") === currency) ?? taxTotals[0];
  const means = arr(settlement.SpecifiedTradeSettlementPaymentMeans);
  const terms = arr(settlement.SpecifiedTradePaymentTerms);
  const typeCode = txt(doc.TypeCode);

  return {
    syntax: "CII",
    profile: classifyProfile(
      txt(root.ExchangedDocumentContext?.GuidelineSpecifiedDocumentContextParameter?.ID),
    ),
    kind: typeCode === "381" ? "creditNote" : "invoice",
    typeCode,
    number: txt(doc.ID),
    issueDate: ciiDate(doc.IssueDateTime),
    dueDate: terms.map((t: Node) => ciiDate(t.DueDateDateTime)).find(Boolean),
    currency,
    buyerReference: txt(agreement.BuyerReference),
    orderReference: txt(agreement.BuyerOrderReferencedDocument?.IssuerAssignedID),
    contractReference: txt(agreement.ContractReferencedDocument?.IssuerAssignedID),
    projectReference: txt(agreement.SpecifiedProcuringProject?.ID),
    precedingInvoice: txt(arr(settlement.InvoiceReferencedDocument)[0]?.IssuerAssignedID),
    deliveryDate: ciiDate(delivery.ActualDeliverySupplyChainEvent?.OccurrenceDateTime),
    period: settlement.BillingSpecifiedPeriod
      ? compact({
          start: ciiDate(settlement.BillingSpecifiedPeriod.StartDateTime),
          end: ciiDate(settlement.BillingSpecifiedPeriod.EndDateTime),
        })
      : undefined,
    notes: arr(doc.IncludedNote)
      .map((n: Node) => txt(n.Content))
      .filter(Boolean) as string[],
    seller: party(agreement.SellerTradeParty),
    buyer: party(agreement.BuyerTradeParty),
    payee: settlement.PayeeTradeParty ? party(settlement.PayeeTradeParty) : undefined,
    delivery: delivery.ShipToTradeParty
      ? compact({
          name: txt(delivery.ShipToTradeParty.Name),
          address: address(delivery.ShipToTradeParty.PostalTradeAddress),
        })
      : undefined,
    lines: arr(tx.IncludedSupplyChainTradeLineItem).map(line),
    allowancesCharges: arr(settlement.SpecifiedTradeAllowanceCharge).map((a: Node) => ({
      isCharge: txt(a.ChargeIndicator?.Indicator) === "true",
      amount: txt(a.ActualAmount),
      reason: txt(a.Reason) ?? txt(a.ReasonCode),
      vatCategory: txt(a.CategoryTradeTax?.CategoryCode),
      vatRate: txt(a.CategoryTradeTax?.RateApplicablePercent),
    })),
    vat: arr(settlement.ApplicableTradeTax).map((t: Node) => ({
      category: txt(t.CategoryCode),
      rate: txt(t.RateApplicablePercent),
      taxable: txt(t.BasisAmount),
      tax: txt(t.CalculatedAmount),
      exemptionReason: txt(t.ExemptionReason),
    })),
    totals:
      compact({
        lineNet: txt(sum.LineTotalAmount),
        allowances: txt(sum.AllowanceTotalAmount),
        charges: txt(sum.ChargeTotalAmount),
        taxExclusive: txt(sum.TaxBasisTotalAmount),
        taxTotal: txt(taxTotal),
        taxInclusive: txt(sum.GrandTotalAmount),
        prepaid: txt(sum.TotalPrepaidAmount),
        rounding: txt(sum.RoundingAmount),
        payable: txt(sum.DuePayableAmount),
      }) ?? {},
    payment: {
      meansCode: txt(means[0]?.TypeCode),
      meansText: txt(means[0]?.Information),
      remittance: txt(settlement.PaymentReference),
      accounts: means
        .map((m: Node) =>
          m.PayeePartyCreditorFinancialAccount
            ? compact({
                iban:
                  txt(m.PayeePartyCreditorFinancialAccount.IBANID) ??
                  txt(m.PayeePartyCreditorFinancialAccount.ProprietaryID),
                name: txt(m.PayeePartyCreditorFinancialAccount.AccountName),
                bic: txt(m.PayeeSpecifiedCreditorFinancialInstitution?.BICID),
              })
            : undefined,
        )
        .filter((a) => a !== undefined),
      mandate: terms.map((t: Node) => txt(t.DirectDebitMandateID)).find(Boolean),
      debitedAccount: txt(means[0]?.PayerPartyDebtorFinancialAccount?.IBANID),
      terms: terms
        .map((t: Node) => txt(t.Description))
        .filter(Boolean)
        .join("\n"),
    },
    attachments: arr(agreement.AdditionalReferencedDocument)
      .filter((d: Node) => txt(d.TypeCode) === "916")
      .map((d: Node) => ({
        id: txt(d.IssuerAssignedID),
        description: txt(d.Name),
        filename: attr(d.AttachmentBinaryObject, "filename"),
        mimeType: attr(d.AttachmentBinaryObject, "mimeCode"),
        uri: txt(d.URIID),
        hasContent: Boolean(txt(d.AttachmentBinaryObject)),
      })),
  };
}
