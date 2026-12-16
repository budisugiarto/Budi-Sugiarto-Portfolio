import { redirect } from 'next/navigation';

const slugAlias: Record<string, string> = {
  'riset-teknologi': 'ugmverse',
  'produk-digital': 'website-revitalization',
};

export default async function ProjectDetailRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const target = slugAlias[slug] ?? slug;
  redirect(`/portfolio/${target}`);
}
