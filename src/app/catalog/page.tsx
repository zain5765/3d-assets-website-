import { redirect } from "next/navigation";

export default async function CatalogRedirect({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const category = params.category;
  redirect(category ? `/shop?category=${category}` : "/shop");
}
