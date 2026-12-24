import { motionSource } from "@/lib/motion-source";
import { MOTION_CASES, getMotionBySlug } from "@/lib/motion-registry";
export const dynamic = "force-static";
export function generateStaticParams() {
  return MOTION_CASES.map(({ slug }) => ({ slug }));
}
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const item = getMotionBySlug((await params).slug);
  if (!item) return new Response(null, { status: 404 });
  return Response.json({ source: (await motionSource(item)) ?? "" });
}
