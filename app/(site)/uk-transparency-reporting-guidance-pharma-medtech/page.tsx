import type { Metadata } from "next";
import ResourceArticle, { generateMetadata as articleMetadata } from "../resources/articles/[slug]/page";
import articleSeo from "../../../data/article-seo.json";
import { UK_TRANSPARENCY_SLUG } from "../../../lib/article-path";

const props = { params: Promise.resolve({ slug: UK_TRANSPARENCY_SLUG }) };

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await articleMetadata(props);
  const seo = articleSeo.find(({ slug }) => slug === UK_TRANSPARENCY_SLUG);
  return { ...metadata, title: seo?.title };
}

export default function UKTransparencyArticle() {
  return ResourceArticle(props);
}
