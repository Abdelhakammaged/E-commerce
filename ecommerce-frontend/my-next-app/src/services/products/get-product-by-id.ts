import api from "@/lib/api";
import { Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProductById(
  id: string
): Promise<Product> {
  const res = await api.get<Product>(`/products/${id}`);

 

  return res.data;
}