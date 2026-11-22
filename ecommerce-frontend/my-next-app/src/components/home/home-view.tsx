"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AxiosError } from "axios";
import { Heart, ShoppingCart, ZoomIn } from "lucide-react";
import { getProducts } from "@/services/products";
import type { Product } from "@/types/product";
import { PageContainer } from "@/components/layout/page-container";
import { HeroSlider } from "@/components/home/hero-slider";

const PAGE_SIZE = 4;
const FETCH_LIMIT = 100;

export default function HomeView() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(featured.length / PAGE_SIZE);
  const visible = featured.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await getProducts({
          isActive: true,
          isFeatured: false,
          page: 1,
          limit: FETCH_LIMIT,
        });
        if (!cancelled) setFeatured(response.data);
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof AxiosError
              ? ((err.response?.data as { message?: string | string[] })
                  ?.message ?? "Could not load featured products.")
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
        <section className="flex flex-col gap-10 py-16">
          <h2 className="text-center text-[42px] font-bold leading-tight text-[#151875]">
            Featured Products
          </h2>

          {error ? (
            <p className="text-center text-sm text-[#8A8FB9]">{error}</p>
          ) : featured.length === 0 ? (
            <p className="text-center text-sm text-[#8A8FB9]">
              No featured products yet. See the full catalog instead.
            </p>
          ) : (
            <>
              <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                {visible.map((product) => {
                  const image =
                    product.variants[0]?.image ?? product.images[0];
                  const price = product.variants[0]?.price;

                  return (
                    <li
                      key={product.id}
                      className="group overflow-hidden bg-white text-center shadow-[0_0_25px_rgba(0,0,0,0.08)]"
                    >
                      {/* Image area */}
                      <div className="relative flex h-[236px] items-center justify-center bg-[#F6F7FB] p-8">
                        {/* Hover actions */}
                        <div className="absolute left-3 top-3 flex items-center gap-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          <button
                            type="button"
                            aria-label="Add to cart"
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEEFFB] text-[#2F1AC4] transition hover:bg-[#dcdcf7]"
                          >
                            <ShoppingCart size={14} />
                          </button>
                          <button
                            type="button"
                            aria-label="Add to wishlist"
                            className="text-[#1389FF] transition hover:text-[#FB2E86]"
                          >
                            <Heart size={15} />
                          </button>
                          <button
                            type="button"
                            aria-label="Quick view"
                            className="text-[#1389FF] transition hover:text-[#FB2E86]"
                          >
                            <ZoomIn size={15} />
                          </button>
                        </div>

                        {image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={image}
                            alt={product.name}
                            className="h-full w-full object-contain"
                          />
                        ) : null}

                        {/* View details button */}
                        <Link
                          href={`/products/${product.id}`}
                          className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 rounded-sm bg-[#08D15F] px-3 py-1.5 text-[11px] font-medium text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          View Details
                        </Link>
                      </div>

                      {/* Info area */}
                      <div className="flex flex-col items-center gap-2 bg-white px-3 py-4 text-[#151875] transition-colors duration-200 group-hover:bg-[#2F1AC4] group-hover:text-white">
                        <p className="w-full truncate text-lg font-bold text-[#FB2E86] transition-colors group-hover:text-white">
                          {product.name}
                        </p>

                        <div className="flex justify-center gap-1.5">
                          {product.variants.map((variant) => (
                            <span
                              key={variant.id}
                              className="h-[4px] w-[14px] rounded-full"
                              style={{ backgroundColor: variant.color }}
                              title={variant.color}
                            />
                          ))}
                        </div>

                        <p className="text-sm">Code - {product.code}</p>
                        {price != null ? (
                          <p className="text-sm">${price}</p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Pagination bars: one per page of PAGE_SIZE items */}
              {totalPages > 1 ? (
                <nav
                  className="flex justify-center gap-1.5"
                  aria-label="Featured products pages"
                >
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setPage(i)}
                      aria-label={`Go to page ${i + 1}`}
                      aria-current={i === page ? "true" : undefined}
                      className="flex h-4 items-center"
                    >
                      <span
                        className={`block h-[3px] rounded-full transition-all ${
                          i === page
                            ? "w-6 bg-[#FB2E86]"
                            : "w-4 bg-[#FFC2DC] hover:bg-[#FB2E86]/60"
                        }`}
                      />
                    </button>
                  ))}
                </nav>
              ) : null}
            </>
          )}
        </section>
      </PageContainer>
    </div>
  );
}
