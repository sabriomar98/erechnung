"use client";

import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  formatAmount,
  formatDate,
  formatIban,
  formatNumber,
  formatPercent,
  paymentMeansLabel,
  typeCodeLabel,
  unitLabel,
  type UiLocale,
} from "@/lib/einvoice/format";
import type { Address, Invoice, Party } from "@/lib/einvoice/types";

function AddressLines({ a }: { a?: Address }) {
  if (!a) return null;
  return (
    <>
      {a.lines?.map((l) => (
        <div key={l}>{l}</div>
      ))}
      {(a.postcode || a.city) && <div>{[a.postcode, a.city].filter(Boolean).join(" ")}</div>}
      {a.country && a.country !== "DE" && <div>{a.country}</div>}
    </>
  );
}

function PartyBlock({ title, p }: { title: string; p: Party }) {
  const t = useTranslations("viewer.invoice");
  return (
    <section aria-label={title} className="min-w-0">
      <h3 className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">{title}</h3>
      <div className="mt-1.5 text-sm leading-relaxed break-words">
        {p.name && <div className="font-semibold">{p.name}</div>}
        {p.tradingName && p.tradingName !== p.name && <div>{p.tradingName}</div>}
        <AddressLines a={p.address} />
        {p.vatId && (
          <div className="mt-1.5">
            {t("vatId")}: {p.vatId}
          </div>
        )}
        {p.taxNumber && (
          <div>
            {t("taxNumber")}: {p.taxNumber}
          </div>
        )}
        {p.legalId && (
          <div>
            {t("legalId")}: {p.legalId}
          </div>
        )}
        {p.contact && (
          <div className="mt-1.5">
            {t("contact")}:{" "}
            {[p.contact.name, p.contact.phone, p.contact.email].filter(Boolean).join(" · ")}
          </div>
        )}
        {p.electronicAddress && (
          <div className="text-muted-foreground">
            {t("electronicAddress")}: {p.electronicAddress.value}
          </div>
        )}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  if (children == null || children === "") return null;
  return (
    <div className="flex justify-between gap-4 py-1 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium [overflow-wrap:anywhere]">{children}</dd>
    </div>
  );
}

export function InvoiceView({ invoice: inv }: { invoice: Invoice }) {
  const t = useTranslations("viewer.invoice");
  const tv = useTranslations("viewer.vatCategories");
  const locale = useLocale() as UiLocale;
  const money = (v?: string) => formatAmount(v, inv.currency, locale);
  const date = (v?: string) => formatDate(v, locale);
  const vatLabel = (c?: string) => (c && tv.has(c) ? tv(c) : (c ?? ""));
  const p = inv.payment;

  return (
    // Always light: an invoice is a sheet of paper, also in dark mode.
    <article
      data-theme="light"
      className="paper text-foreground rounded-2xl p-5 sm:p-10 print:border-0 print:p-0 print:shadow-none"
    >
      <header className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
        <div>
          <p className="text-muted-foreground text-sm">{typeCodeLabel(inv.typeCode, locale)}</p>
          <h2 className="text-h2 font-semibold">
            {t(inv.kind)} {inv.number}
          </h2>
        </div>
        <dl className="min-w-56">
          <Row label={t("issueDate")}>{date(inv.issueDate)}</Row>
          <Row label={t("dueDate")}>{date(inv.dueDate)}</Row>
          <Row label={t("deliveryDate")}>{date(inv.deliveryDate)}</Row>
          <Row label={t("period")}>
            {inv.period && `${date(inv.period.start)} – ${date(inv.period.end)}`}
          </Row>
        </dl>
      </header>

      <div className="grid gap-6 border-b py-5 sm:grid-cols-2">
        <PartyBlock title={t("seller")} p={inv.seller} />
        <PartyBlock title={t("buyer")} p={inv.buyer} />
        {inv.payee && <PartyBlock title={t("payee")} p={inv.payee} />}
        {inv.delivery && (
          <PartyBlock
            title={t("delivery")}
            p={{ name: inv.delivery.name, address: inv.delivery.address }}
          />
        )}
      </div>

      <dl className="grid gap-x-8 border-b py-4 sm:grid-cols-2">
        <Row label={t("buyerReference")}>{inv.buyerReference}</Row>
        <Row label={t("orderReference")}>{inv.orderReference}</Row>
        <Row label={t("contractReference")}>{inv.contractReference}</Row>
        <Row label={t("projectReference")}>{inv.projectReference}</Row>
        <Row label={t("precedingInvoice")}>{inv.precedingInvoice}</Row>
        <Row label={t("currency")}>{inv.currency}</Row>
      </dl>

      <section className="py-5" aria-labelledby="lines-h">
        <h3 id="lines-h" className="mb-3 font-semibold">
          {t("lines")}
        </h3>
        {/* Table on wide screens, stacked cards on phones. */}
        <div className="hidden overflow-x-auto md:block print:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-muted-foreground border-b text-left">
                <th scope="col" className="py-2 pr-2 font-medium">
                  {t("pos")}
                </th>
                <th scope="col" className="py-2 pr-2 font-medium">
                  {t("description")}
                </th>
                <th scope="col" className="py-2 pr-2 text-right font-medium">
                  {t("quantity")}
                </th>
                <th scope="col" className="py-2 pr-2 text-right font-medium">
                  {t("unitPrice")}
                </th>
                <th scope="col" className="py-2 pr-2 text-right font-medium">
                  {t("vatRate")}
                </th>
                <th scope="col" className="py-2 text-right font-medium">
                  {t("lineTotal")}
                </th>
              </tr>
            </thead>
            <tbody>
              {inv.lines.map((l, i) => (
                <tr key={`${l.id}-${i}`} className="border-b align-top">
                  <td className="py-2 pr-2">{l.id ?? i + 1}</td>
                  <td className="py-2 pr-2">
                    <div className="font-medium">{l.name}</div>
                    {l.description && <div className="text-muted-foreground">{l.description}</div>}
                    {l.period && (
                      <div className="text-muted-foreground">
                        {date(l.period.start)} – {date(l.period.end)}
                      </div>
                    )}
                    {l.note && <div className="text-muted-foreground">{l.note}</div>}
                  </td>
                  <td className="py-2 pr-2 text-right whitespace-nowrap">
                    {formatNumber(l.quantity, locale)} {unitLabel(l.unitCode, locale)}
                  </td>
                  <td className="py-2 pr-2 text-right whitespace-nowrap">{money(l.netPrice)}</td>
                  <td className="py-2 pr-2 text-right whitespace-nowrap">
                    {formatPercent(l.vatRate, locale)}
                  </td>
                  <td className="py-2 text-right whitespace-nowrap">{money(l.lineNet)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-3 md:hidden print:hidden">
          {inv.lines.map((l, i) => (
            <li key={`${l.id}-${i}`} className="rounded-lg border p-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="font-medium">
                  {l.id ?? i + 1}. {l.name}
                </span>
                <span className="font-semibold whitespace-nowrap">{money(l.lineNet)}</span>
              </div>
              {l.description && <p className="text-muted-foreground mt-1">{l.description}</p>}
              <p className="text-muted-foreground mt-1">
                {formatNumber(l.quantity, locale)} {unitLabel(l.unitCode, locale)} ×{" "}
                {money(l.netPrice)} · {t("vatRate")} {formatPercent(l.vatRate, locale)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {inv.allowancesCharges.length > 0 && (
        <section className="border-t py-4">
          <h3 className="mb-2 font-semibold">{t("allowancesCharges")}</h3>
          <dl>
            {inv.allowancesCharges.map((a, i) => (
              <Row
                key={i}
                label={`${a.isCharge ? t("charge") : t("allowance")}${a.reason ? `: ${a.reason}` : ""}`}
              >
                {`${a.isCharge ? "" : "−"}${money(a.amount)}`}
              </Row>
            ))}
          </dl>
        </section>
      )}

      <div className="grid gap-8 border-t py-5 md:grid-cols-2">
        <section aria-labelledby="vat-h">
          <h3 id="vat-h" className="mb-2 font-semibold">
            {t("vatBreakdown")}
          </h3>
          <dl>
            {inv.vat.map((v, i) => (
              <div key={i}>
                <Row label={`${vatLabel(v.category)} ${formatPercent(v.rate, locale)}`}>
                  {money(v.tax)}
                </Row>
                <p className="text-muted-foreground text-xs">
                  {t("taxableAmount")}: {money(v.taxable)}
                  {v.exemptionReason && ` · ${t("exemptionReason")}: ${v.exemptionReason}`}
                </p>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="totals-h">
          <h3 id="totals-h" className="mb-2 font-semibold">
            {t("totals")}
          </h3>
          <dl>
            <Row label={t("lineNetTotal")}>{money(inv.totals.lineNet)}</Row>
            <Row label={t("allowanceTotal")}>{money(inv.totals.allowances)}</Row>
            <Row label={t("chargeTotal")}>{money(inv.totals.charges)}</Row>
            <Row label={t("taxExclusive")}>{money(inv.totals.taxExclusive)}</Row>
            <Row label={t("taxTotal")}>{money(inv.totals.taxTotal)}</Row>
            <Row label={t("taxInclusive")}>{money(inv.totals.taxInclusive)}</Row>
            <Row label={t("prepaid")}>{money(inv.totals.prepaid)}</Row>
            <Row label={t("rounding")}>{money(inv.totals.rounding)}</Row>
          </dl>
          {inv.totals.payable && (
            <div className="bg-primary text-primary-foreground mt-2 flex justify-between rounded-lg px-3 py-2">
              <span className="font-semibold">{t("payable")}</span>
              <span className="font-bold">{money(inv.totals.payable)}</span>
            </div>
          )}
        </section>
      </div>

      <section className="border-t py-5" aria-labelledby="pay-h">
        <h3 id="pay-h" className="mb-2 font-semibold">
          {t("payment")}
        </h3>
        <dl className="grid gap-x-8 sm:grid-cols-2">
          <Row label={t("paymentMeans")}>
            {p.meansCode && (p.meansText ?? paymentMeansLabel(p.meansCode, locale))}
          </Row>
          {p.accounts.map((a, i) => (
            <div key={i} className="contents">
              <Row label={t("iban")}>{formatIban(a.iban)}</Row>
              <Row label={t("bic")}>{a.bic}</Row>
              <Row label={t("accountName")}>{a.name}</Row>
            </div>
          ))}
          <Row label={t("remittance")}>{p.remittance}</Row>
          <Row label={t("mandate")}>{p.mandate}</Row>
        </dl>
        {p.terms && (
          <p className="mt-2 text-sm whitespace-pre-line">
            <span className="text-muted-foreground">{t("paymentTerms")}: </span>
            {p.terms}
          </p>
        )}
      </section>

      {inv.notes.length > 0 && (
        <section className="border-t py-5">
          <h3 className="mb-2 font-semibold">{t("notes")}</h3>
          {inv.notes.map((n, i) => (
            <p key={i} className="text-sm whitespace-pre-line">
              {n}
            </p>
          ))}
        </section>
      )}

      {inv.attachments.length > 0 && (
        <section className="border-t py-5">
          <h3 className="mb-2 font-semibold">{t("attachments")}</h3>
          <ul className="list-disc pl-5 text-sm">
            {inv.attachments.map((a, i) => (
              <li key={i}>
                {[a.id, a.description, a.filename, a.uri].filter(Boolean).join(" · ")}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
