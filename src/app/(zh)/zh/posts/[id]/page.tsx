import type { Metadata } from "next";
import LocalePost from "@/components/intl/LocalePost";
import { localePostMetadata } from "@/lib/i18n/metadata";

export const dynamic = "force-dynamic";

interface Params {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  return localePostMetadata("zh", id);
}

export default async function ZhPostPage({ params }: Params) {
  const { id } = await params;
  return <LocalePost locale="zh" id={id} />;
}
