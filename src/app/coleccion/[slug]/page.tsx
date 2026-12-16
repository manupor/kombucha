import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { flavors } from "@/lib/content";
import ProductView from "@/components/ProductView";

export const dynamicParams = false;
export const generateStaticParams = () => flavors.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = flavors.find((x) => x.slug === slug);
  if (!f) return {};
  return { title: f.name, description: `${f.descriptors}. ${f.summary}`, openGraph: { images: [f.can] } };
}

export default async function Producto({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = flavors.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  return <ProductView idx={i} />;
}
