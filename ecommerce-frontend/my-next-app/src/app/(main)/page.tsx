import { connection } from "next/server";
import HomeView from "@/components/home/home-view";
import { getProducts } from "@/services/products/products";
import type { Product } from "@/types/product";

export default async function HomePage() {
  // The home page still has to open when the backend is not running,
  // so a failed request just means no featured products yet.
  // Products come from the backend at request time, not at build time,
  // so an empty build never gets baked in.
  await connection();

  let featured: Product[] = [];

  try {
    const response = await getProducts({
      isActive: true,
      isFeatured: true,
      page: 1,
      limit: 10,
    });
    featured = response.data;
  } catch {
    featured = [];
  }

  return <HomeView featured={featured} />;
}
