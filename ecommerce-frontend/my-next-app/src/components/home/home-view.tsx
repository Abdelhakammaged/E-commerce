"use client";

import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { getProducts } from "@/services/products";
import type { Product } from "@/types/product";
import { PageContainer } from "@/components/layout/page-container";
import { HeroSlider } from "@/components/home/hero-slider";

export default function HomeView() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await getProducts({
          isActive: true,
          isFeatured: true,
          page: 1,
          limit: 4,
        });
        if (!cancelled) setFeatured(response.data);
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof AxiosError
              ? ((err.response?.data as { message?: string })?.message ??
                "Could not load featured products.")
              : "Could not load featured products.";
          setError(Array.isArray(message) ? message.join(", ") : message);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <HeroSlider />

      <PageContainer>
        <section className="flex flex-col gap-4">
          <h2 className="text-center text-[32px] font-bold text-[#151875]">
            Featured Products
          </h2>
          {error ? (
            <p className="text-center text-sm text-[#8A8FB9]">{error}</p>
          ) : featured.length === 0 ? (
            <p className="text-center text-sm text-[#8A8FB9]">
              No featured products yet. See the full catalog instead.
            </p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => {
                const image = product.variants[0]?.image ?? product.images[0];
                return (
                  <li
                    key={product.id}
                    className="overflow-hidden bg-white text-center shadow-[0_0_12px_rgba(21,24,117,0.08)]"
                  >
                    <div className="flex h-44 items-center justify-center bg-[#F6F7FB]">
                      {image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="px-3 py-4">
                      <p className="truncate font-bold text-[#FB2E86]">
                        {product.name}
                      </p>
                      <div className="flex gap-2 justify-center">
                        {product.variants.map((variant) => (
                          <div
                            key={variant.id}
                            className="w-[25px] h-[10px] rounded-xl border border-gray-300"
                            style={{ backgroundColor: variant.color }}
                            title={variant.color}
                          />
                        ))}
                      </div>
                      <p className="mt-1 text-sm text-[#151875]">
                        Code: {product.code}
                      </p>
                      <p className="mt-1 text-sm text-[#151875]">
                        $ {product.variants[0]?.price}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </PageContainer>
    </div>
  );
}
