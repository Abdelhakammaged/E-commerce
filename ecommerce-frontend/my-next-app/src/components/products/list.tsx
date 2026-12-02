"use client";

import { useEffect, useMemo, useState } from "react";
import { AxiosError } from "axios";
import { getProducts } from "@/services/products/products";
import type { Product, ProductsMeta } from "@/types/product";
import { useCart } from "@/components/cart/cart-provider";
import { PageContainer } from "@/components/layout/page-container";
import { useRouter } from "next/navigation";

type ViewMode = "list" | "grid";
type SortKey = "best" | "price-asc" | "price-desc" | "name";

/* ---------- icons ---------- */

const CartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="9" cy="20" r="1.2" />
    <circle cx="18" cy="20" r="1.2" />
    <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.1a1 1 0 0 0 1-.8L20.5 8H6" />
  </svg>
);

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1Z" />
  </svg>
);

const ZoomIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
  </svg>
);

const GridIcon = () => (
  <svg
    viewBox="0 0 16 16"
    className="h-3.5 w-3.5"
    fill="currentColor"
    aria-hidden
  >
    <rect x="1" y="1" width="6" height="6" rx="1" />
    <rect x="9" y="1" width="6" height="6" rx="1" />
    <rect x="1" y="9" width="6" height="6" rx="1" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
  </svg>
);

const ListIcon = () => (
  <svg
    viewBox="0 0 16 16"
    className="h-3.5 w-3.5"
    fill="currentColor"
    aria-hidden
  >
    <rect x="1" y="2" width="3" height="3" rx="0.5" />
    <rect x="6" y="2.5" width="9" height="2" rx="1" />
    <rect x="1" y="6.5" width="3" height="3" rx="0.5" />
    <rect x="6" y="7" width="9" height="2" rx="1" />
    <rect x="1" y="11" width="3" height="3" rx="0.5" />
    <rect x="6" y="11.5" width="9" height="2" rx="1" />
  </svg>
);

function Stars({ value }: { value: number }) {
  return (
    <span
      className="flex items-center text-xs"
      aria-label={`${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={
            n <= Math.round(value) ? "text-[#FFC416]" : "text-[#B2B2B2]"
          }
        >
          ★
        </span>
      ))}
    </span>
  );
}

/* ---------- round action button ---------- */

function RoundButton({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F7FB] transition-colors hover:bg-[#EEEFFB] disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "text-[#FB2E86]" : "text-[#151875]"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------- product card ---------- */

function ProductItem({ product, view }: { product: Product; view: ViewMode }) {
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? "",
  );
  const [wishlisted, setWishlisted] = useState(false);
  const router = useRouter();
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0] ??
    null;

  // Unique colours, each represented by its first variant (prefer in stock).
  const colorOptions = useMemo(() => {
    const map = new Map<string, Product["variants"][number]>();
    for (const v of product.variants) {
      const existing = map.get(v.color);
      if (!existing || (existing.stock <= 0 && v.stock > 0))
        map.set(v.color, v);
    }
    return Array.from(map.values());
  }, [product.variants]);

  // Sizes available for the currently selected colour.
  const sizeOptions = selectedVariant
    ? product.variants.filter((v) => v.color === selectedVariant.color)
    : [];

  const variantImage = selectedVariant?.image ?? null;
  const primaryImage = variantImage ?? product.images[0];
  const hoverImage = variantImage ? undefined : product.images[1];

  const rating = (product as Product & { rating?: number }).rating;
  const outOfStock = !selectedVariant || selectedVariant.stock <= 0;
  const isList = view === "list";

  const handleAdd = () => {
    if (!selectedVariant) return;
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      name: product.name,
      color: selectedVariant.color,
      size: selectedVariant.size,
      price: Number(selectedVariant.price),
      image: selectedVariant.image ?? product.images[0] ?? null,
      stock: selectedVariant.stock,
    });
  };

  return (
    <li
      className={`flex gap-6 bg-white p-2.5 shadow-[0_0_25px_rgba(0,0,0,0.06)] outline-2 outline-offset-2 outline-transparent transition-[outline-color]   dark:bg-zinc-900 ${
        isList ? "flex-col sm:flex-row sm:items-center" : "flex-col"
      }`}
    >
      {/* image */}
      <div
        className={`group relative shrink-0 overflow-hidden bg-[#F6F7FB] dark:bg-zinc-800 ${
          isList ? "h-[108px] w-full sm:w-[156px]" : "aspect-[4/3] w-full"
        }`}
      >
        {primaryImage ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={primaryImage}
              src={primaryImage}
              alt={product.name}
              className={`h-full w-full object-cover transition-opacity duration-200 ${
                hoverImage ? "group-hover:opacity-0" : ""
              }`}
            />
            {hoverImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={hoverImage}
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-400">
            No image
          </div>
        )}
      </div>

      {/* details */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 pb-1 sm:pr-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2
            className="text-sm font-bold text-[#151875] dark:text-zinc-100 cursor-pointer"
            onClick={() => router.push(`/products/${product.id}`)}
          >
            {product.name}
          </h2>

          {colorOptions.length > 0 && (
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Colour"
            >
              {colorOptions.map((v) => {
                const active = selectedVariant?.color === v.color;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-label={v.color}
                    aria-pressed={active}
                    title={v.color}
                    onClick={() => setSelectedVariantId(v.id)}
                    style={{ backgroundColor: v.color }}
                    className={`h-2.5 w-2.5 rounded-full border border-black/10 transition-transform ${
                      active
                        ? "scale-125 ring-2 ring-[#151875]/30 ring-offset-1"
                        : ""
                    } ${v.stock <= 0 ? "opacity-40" : ""}`}
                  />
                );
              })}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-xs">
          {selectedVariant && (
            <div className="flex items-center gap-2">
              {Number(selectedVariant.discountPercent) > 0 ? (
                <>
                  {/* Discounted Price */}
                  <span className="font-semibold text-[#151875] dark:text-zinc-200">
                    $
                    {(
                      Number(selectedVariant.price) *
                      (1 - Number(selectedVariant.discountPercent) / 100)
                    ).toFixed(2)}
                  </span>

                  {/* Original Price */}
                  <span className="text-[#9A9CAA] line-through">
                    ${Number(selectedVariant.price).toFixed(2)}
                  </span>

                  {/* Discount Percentage */}
                  <span className="rounded bg-red-100 px-1.5 py-0.5 text-red-600">
                    -{selectedVariant.discountPercent}%
                  </span>
                </>
              ) : (
                <span className="text-[#151875] dark:text-zinc-200">
                  ${Number(selectedVariant.price).toFixed(2)}
                </span>
              )}
            </div>
          )}

          {typeof rating === "number" && <Stars value={rating} />}

          <span className="text-[#9A9CAA]">{product.code}</span>
        </div>
        <p className="line-clamp-2 text-xs leading-5 text-[#9A9CAA]">
          {product.description}
        </p>
        <p className="text-[11px] text-[#9A9CAA]">
          {product.brand.name} · {product.category.name}
        </p>
        {sizeOptions.length > 1 && (
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Size"
          >
            {sizeOptions.map((v) => (
              <button
                key={v.id}
                type="button"
                disabled={v.stock <= 0}
                aria-pressed={selectedVariant?.id === v.id}
                onClick={() => setSelectedVariantId(v.id)}
                className={`rounded border px-2 py-0.5 text-[11px] transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  selectedVariant?.id === v.id
                    ? "border-[#151875] bg-[#151875] text-white"
                    : "border-[#E0E1F0] text-[#151875] hover:border-[#151875] dark:text-zinc-200"
                }`}
              >
                {v.size}
              </button>
            ))}
          </div>
        )}
        {selectedVariant && (
          <span
            className={`text-[11px] ${
              selectedVariant.stock > 0 ? "text-[#9A9CAA]" : "text-red-600"
            }`}
          >
            {selectedVariant.stock > 0
              ? `${selectedVariant.stock} in stock`
              : "Out of stock"}
          </span>
        )}
        <div className="mt-1 flex items-center gap-2">
          <RoundButton
            label="Add to cart"
            onClick={handleAdd}
            disabled={outOfStock}
          >
            <CartIcon />
          </RoundButton>
          <RoundButton
            label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => setWishlisted((w) => !w)}
            active={wishlisted}
          >
            <HeartIcon filled={wishlisted} />
          </RoundButton>
          <RoundButton
            label="View larger image"
            onClick={() =>
              primaryImage && window.open(primaryImage, "_blank", "noopener")
            }
            disabled={!primaryImage}
          >
            <ZoomIcon />
          </RoundButton>
        </div>
      </div>
    </li>
  );
}

/* ---------- page ---------- */

const PER_PAGE_OPTIONS = [5, 10, 20];

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [meta, setMeta] = useState<ProductsMeta | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [view, setView] = useState<ViewMode>("list");
  const [sort, setSort] = useState<SortKey>("best");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const response = await getProducts({
          isActive: true,
          isFeatured: false,
          search: query,
          page,
          limit,
        });

        if (!cancelled) {
          setProducts(response.data);
          setMeta(response.meta);
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof AxiosError
              ? ((err.response?.data as { message?: string })?.message ??
                "Failed to load products.")
              : "Something went wrong.";
          setError(Array.isArray(message) ? message.join(", ") : message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [page, limit, query]);

  // Search + sort apply to the products on the current page.

  const controlClass =
    "h-6 rounded-sm border border-[#E7E6EF] bg-white px-2 text-[11px] text-[#151875] outline-none focus:border-[#151875] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200";

  return (
    <>
      {/* hero banner */}
      <section className="bg-[#F6F5FF] dark:bg-zinc-900">
        <PageContainer>
          <div className="flex flex-col gap-1 py-14">
            <h1 className="text-[22px] font-bold tracking-tight text-[#151875] dark:text-zinc-100">
              Shop List
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="text-[11px] text-black dark:text-zinc-300"
            >
              Home . Pages . <span className="text-[#FB2E86]">Shop List</span>
            </nav>
          </div>
        </PageContainer>
      </section>

      <PageContainer>
        {/* toolbar */}
        <div className="flex flex-col gap-4 pt-10 md:flex-row md:items-end md:justify-between">
          <header className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-[#151875] dark:text-zinc-100">
              Ecommerce Accessories &amp; Fashion items
            </h2>
            {meta && (
              <p className="text-[10px] text-[#8A8FB9]">
                About {meta.total.toLocaleString()} result
                {meta.total === 1 ? "" : "s"}
              </p>
            )}
          </header>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#3F509E] dark:text-zinc-300">
            <label className="flex items-center gap-2">
              Per Page:
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className={`${controlClass} w-14`}
              >
                {PER_PAGE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2">
              Sort By:
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className={`${controlClass} w-28`}
              >
                <option value="best">Best Match</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </label>

            <div className="flex items-center gap-2">
              View:
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
                className={
                  view === "grid"
                    ? "text-[#151875] dark:text-zinc-100"
                    : "text-[#B2B6D6]"
                }
              >
                <GridIcon />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={
                  view === "list"
                    ? "text-[#151875] dark:text-zinc-100"
                    : "text-[#B2B6D6]"
                }
              >
                <ListIcon />
              </button>
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search products"
              className={`${controlClass} w-40`}
            />
          </div>
        </div>

        {/* states */}
        {loading && <p className="text-sm text-zinc-500">Loading products…</p>}

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="text-sm text-zinc-500">No products found.</p>
        )}

        {/* list / grid */}
        {!loading && !error && products.length > 0 && (
          <ul
            className={
              view === "list"
                ? "flex flex-col gap-6"
                : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {products.map((product) => (
              <ProductItem key={product.id} product={product} view={view} />
            ))}
          </ul>
        )}

        {/* pagination */}
        {meta && meta.totalPages > 1 && (
          <div className="flex items-center justify-between gap-4 pb-10">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded border border-[#E7E6EF] px-3 py-1.5 text-sm text-[#151875] disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200"
            >
              Previous
            </button>
            <span className="text-sm text-[#8A8FB9]">
              Page {meta.page} of {meta.totalPages}
            </span>
            <button
              type="button"
              disabled={page >= meta.totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="rounded border border-[#E7E6EF] px-3 py-1.5 text-sm text-[#151875] disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200"
            >
              Next
            </button>
          </div>
        )}
      </PageContainer>
    </>
  );
};

export default ProductList;
