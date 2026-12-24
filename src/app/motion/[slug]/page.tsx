import { motionSource } from "@/lib/motion-source";

import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { MOTION_CASES, getMotionBySlug } from "@/lib/motion-registry";
import { MotionDetailView } from "@/components/detail/MotionDetailView";

export function generateStaticParams() {
  return MOTION_CASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMotionBySlug(slug);
  if (!item) return { title: "Raster Motion" };
  return {
    title: `${item.title.en} (${item.id}) — Raster Motion`,
    description: item.summary.en,
  };
}

export default async function MotionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMotionBySlug(slug);
  if (!item) notFound();
  const source = await motionSource(item);
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 text-[14px] text-[var(--ink-secondary)]">
          Loading...
        </div>
      }
    >
      <MotionDetailView source={source} slug={slug} />
    </Suspense>
  );
}
