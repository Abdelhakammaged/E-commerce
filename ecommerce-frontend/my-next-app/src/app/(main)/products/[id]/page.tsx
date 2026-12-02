// app/products/[id]/page.tsx

import ProductDetails from "@/components/products/ProductDetails";
import { getProductById } from "@/services/products/get-product-by-id";


export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);
  return <ProductDetails id={id} product={product}/>;
}