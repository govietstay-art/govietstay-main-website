import GuidePage, { meta } from "../GuidePage";
import { guides } from "../guides";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return guides.slice(1).map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function guide({ params }: Props) {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return meta(await guide(props));
}
export default async function Page(props: Props) {
  return <GuidePage g={await guide(props)} />;
}
