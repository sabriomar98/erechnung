// Syntax-independent invoice model, named after EN 16931 business terms (BT/BG).
// Amounts are kept as the original decimal strings: we display, we never recompute.

export type Syntax = "UBL" | "CII";

export interface Address {
  lines?: string[]; // BT-35/36/162 (street lines); omitted when empty
  postcode?: string; // BT-38
  city?: string; // BT-37
  subdivision?: string; // BT-39
  country?: string; // BT-40 (ISO 3166-1 alpha-2)
}

export interface Party {
  name?: string; // BT-27 / BT-44 (legal registration name)
  tradingName?: string; // BT-28 / BT-45
  address?: Address;
  vatId?: string; // BT-31 / BT-48
  taxNumber?: string; // BT-32 (seller only)
  legalId?: string; // BT-30 / BT-47
  electronicAddress?: { value: string; scheme?: string }; // BT-34 / BT-49
  contact?: { name?: string; phone?: string; email?: string }; // BG-6 / BG-9
}

export interface Line {
  id?: string; // BT-126
  name?: string; // BT-153
  description?: string; // BT-154
  sellerItemId?: string; // BT-155
  note?: string; // BT-127
  quantity?: string; // BT-129
  unitCode?: string; // BT-130
  netPrice?: string; // BT-146
  baseQuantity?: string; // BT-149
  lineNet?: string; // BT-131
  vatCategory?: string; // BT-151
  vatRate?: string; // BT-152
  period?: { start?: string; end?: string }; // BG-26
}

export interface AllowanceCharge {
  isCharge: boolean;
  amount?: string; // BT-92 / BT-99
  reason?: string; // BT-97 / BT-104
  vatCategory?: string;
  vatRate?: string;
}

export interface VatBreakdown {
  category?: string; // BT-118
  rate?: string; // BT-119
  taxable?: string; // BT-116
  tax?: string; // BT-117
  exemptionReason?: string; // BT-120
}

export interface Totals {
  lineNet?: string; // BT-106
  allowances?: string; // BT-107
  charges?: string; // BT-108
  taxExclusive?: string; // BT-109
  taxTotal?: string; // BT-110
  taxInclusive?: string; // BT-112
  prepaid?: string; // BT-113
  rounding?: string; // BT-114
  payable?: string; // BT-115
}

export interface PaymentAccount {
  iban?: string; // BT-84
  name?: string; // BT-85
  bic?: string; // BT-86
}

export interface Attachment {
  id?: string; // BT-122
  description?: string; // BT-123
  filename?: string;
  mimeType?: string;
  uri?: string; // BT-124
  hasContent: boolean;
}

export interface ProfileInfo {
  /** Raw BT-24 specification identifier. */
  id: string;
  /** Short human label, e.g. "XRechnung 3.0", "ZUGFeRD / Factur-X EN 16931". */
  label: string;
  /** False for ZUGFeRD MINIMUM / BASIC WL: not an e-invoice under the German UStG (BMF FAQ 7). */
  isEInvoice: boolean;
  /** Present when the profile is a ZUGFeRD/Factur-X profile without full invoice data. */
  zugferdProfile?: "MINIMUM" | "BASIC WL";
}

export interface Invoice {
  syntax: Syntax;
  profile: ProfileInfo;
  kind: "invoice" | "creditNote";
  typeCode?: string; // BT-3
  number?: string; // BT-1
  issueDate?: string; // BT-2 (ISO yyyy-mm-dd)
  dueDate?: string; // BT-9
  currency?: string; // BT-5
  buyerReference?: string; // BT-10 (Leitweg-ID for public buyers)
  orderReference?: string; // BT-13
  contractReference?: string; // BT-12
  projectReference?: string; // BT-11
  precedingInvoice?: string; // BT-25
  deliveryDate?: string; // BT-72
  period?: { start?: string; end?: string }; // BG-14
  notes: string[]; // BT-22
  seller: Party;
  buyer: Party;
  payee?: Party; // BG-10
  delivery?: { name?: string; address?: Address }; // BG-13
  lines: Line[];
  allowancesCharges: AllowanceCharge[];
  vat: VatBreakdown[];
  totals: Totals;
  payment: {
    meansCode?: string; // BT-81
    meansText?: string; // BT-82
    remittance?: string; // BT-83
    accounts: PaymentAccount[];
    mandate?: string; // BT-89
    debitedAccount?: string; // BT-91
    terms?: string; // BT-20
  };
  attachments: Attachment[];
}

export type ReadErrorCode =
  | "tooLarge"
  | "unsupported"
  | "malformed"
  | "notInvoice"
  | "pdfWithoutXml"
  | "pdfBroken"
  | "unknown";

export type ReadResult =
  | { ok: true; invoice: Invoice; container: "xml" | "pdf"; embeddedName?: string }
  | { ok: false; error: ReadErrorCode; detail?: string };
