import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  // Always validate: an explicit locale may come from an untrusted route param. Routes outside
  // the [locale] tree (e.g. /design-system) have no param at all and fall back to German.
  const candidate = locale ?? (await rootParams.locale()) ?? routing.defaultLocale;
  if (!hasLocale(routing.locales, candidate)) notFound();
  return {
    locale: candidate,
    messages: (await import(`../../messages/${candidate}.json`)).default,
  };
});
