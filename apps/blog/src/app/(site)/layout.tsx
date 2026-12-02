import { SiteShell } from '@/components/layout/site-shell';
import { getCategories } from '@/domain/posts/queries';

export default async function SiteLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getCategories();
  return <SiteShell categories={categories}>{children}</SiteShell>;
}
