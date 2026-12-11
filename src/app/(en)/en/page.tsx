import type { Metadata } from "next";
import LocaleHome from "@/components/intl/LocaleHome";
import { localeHomeMetadata } from "@/lib/i18n/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = localeHomeMetadata("en");

export default function EnHomePage() {
  return <LocaleHome locale="en" />;
}
