import HomeView from "@/components/home/home-view";
import { getProducts } from "@/services/products/products";

export default async function HomePage() {
  const featured = await getProducts({
    isActive: true,
    isFeatured: true,
    page: 1,
    limit: 10,
  });
  console.log(featured.data);
  return <HomeView featured={featured.data} />;
}
