"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

/* ---------- Types (match ProductResponseDto) ---------- */
export interface ProductVariant {
  id: string;
  productId: string;
  color: string;
  size: string;
  price: string;
  discountPercent: string;
  stock: number;
  sku: string | null;
  image: string | null;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  isActive: boolean;
  code: string;
  isFeatured: boolean;
  rating: number;
  reviewsCount: number;
  category: { id: string; name: string } | null;
  brand: { id: string; name: string } | null;
  variants: ProductVariant[];
}

/* ---------- Helpers ---------- */
const money = (n: number) => `$${n.toFixed(2)}`;

const finalPrice = (v: ProductVariant) => {
  const price = Number(v.price);
  const discount = Number(v.discountPercent) || 0;
  return { original: price, final: price * (1 - discount / 100), discount };
};

const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

function Stars({ value }: { value: number }) {
  return (
    <span
      className="text-sm tracking-widest"
      aria-label={`Rating ${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={
            i <= Math.round(value) ? "text-[#ffc416]" : "text-[#d5d5e5]"
          }
        >
          ★
        </span>
      ))}
    </span>
  );
}

type Tab = "description" | "additional" | "reviews" | "video";

const TABS: [Tab, string][] = [
  ["description", "Description"],
  ["additional", "Additional Info"],
  ["reviews", "Reviews"],
  ["video", "Video"],
];

/* ---------- Component ---------- */
export default function ProductDetails({
  id,
  product,
}: {
  id: string;
  product: Product;
}) {
  const [error, setError] = useState<string | null>(null);
  console.log(product);
  const defaultVariant = product?.variants?.[0] ?? null;

  const [color, setColor] = useState<string | null>(
    defaultVariant?.color ?? null,
  );
  const [size, setSize] = useState<string | null>(defaultVariant?.size ?? null);
  const [activeImage, setActiveImage] = useState<string | null>(
    defaultVariant?.image ?? product?.images?.[0] ?? null,
  );
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const [tab, setTab] = useState<Tab>("description");

  /* Fetch product */

  /* Derived data */
  const colors = useMemo(
    () => Array.from(new Set(product?.variants.map((v) => v.color) ?? [])),
    [product],
  );

  const sizesForColor = useMemo(
    () =>
      (product?.variants ?? [])
        .filter((v) => v.color === color)
        .map((v) => ({ size: v.size, stock: v.stock })),
    [product, color],
  );

  const selectedVariant = useMemo(
    () =>
      product?.variants.find((v) => v.color === color && v.size === size) ??
      defaultVariant,
    [product, color, size, defaultVariant],
  );

  const gallery = useMemo(() => {
    if (!product) return [];
    const variantImages = product.variants
      .map((v) => v.image)
      .filter(Boolean) as string[];
    return Array.from(new Set([...product.images, ...variantImages]));
  }, [product]);

  const allSizes = useMemo(
    () => Array.from(new Set(product?.variants.map((v) => v.size) ?? [])),
    [product],
  );

  /* Handlers */
  const selectColor = (c: string) => {
    setColor(c);
    const options = product!.variants.filter((v) => v.color === c);
    const keep = options.find((v) => v.size === size) ?? options[0];
    setSize(keep.size);
    if (keep.image) setActiveImage(keep.image);
    setQty(1);
  };

  const selectSize = (s: string) => {
    setSize(s);
    const v = product!.variants.find((x) => x.color === color && x.size === s);
    if (v?.image) setActiveImage(v.image);
    setQty(1);
  };

  const addToCart = () => {
    if (!selectedVariant) return;
    // TODO: connect to your cart store / endpoint
    console.log("Add to cart", {
      variantId: selectedVariant.id,
      quantity: qty,
    });
  };

  /* States */

  if (error || !product) {
    return (
      <>
        <Hero />
        <div className="px-5 py-24 text-center text-[#151875]">
          <p>{error ?? "Something went wrong"}</p>
          <Link
            href="/products"
            className="mt-4 inline-block bg-[#fb2e86] px-6 py-2.5 text-white"
          >
            Back to products
          </Link>
        </div>
      </>
    );
  }

  const price = selectedVariant ? finalPrice(selectedVariant) : null;
  const stock = selectedVariant?.stock ?? 0;

  return (
    <>
      <Hero />

      {/* ---------- Product section ---------- */}
      <section className="mx-auto w-full max-w-[1170px] px-4">
        <div className="my-12 grid grid-cols-1 gap-4 bg-white p-3 shadow-[0_0_25px_10px_#f6f4fd] md:grid-cols-[90px_1.2fr_1.5fr]">
          {/* Thumbnails */}
          <div className="order-2 flex gap-2 md:order-none md:flex-col">
            {gallery.slice(0, 4).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(src)}
                className={cx(
                  "aspect-square w-[70px] overflow-hidden border-2 bg-[#f6f7fb] p-0 md:w-full",
                  src === activeImage
                    ? "border-[#fb2e86]"
                    : "border-transparent",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main image */}
          <div className="flex min-h-[380px] items-center justify-center bg-[#f6f7fb]">
            {activeImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeImage}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-[#8a8fb9]">No image</span>
            )}
          </div>

          {/* Info */}
          <div className="px-4 py-2 text-[#151875]">
            <h1 className="mb-2 text-[28px] font-semibold">{product.name}</h1>

            <div className="mb-2 flex items-center gap-2">
              <Stars value={product.rating} />
              <span className="text-xs text-[#8a8fb9]">
                ({product.reviewsCount})
              </span>
            </div>

            {price && (
              <div className="mb-4 flex items-center gap-3">
                <span className="text-lg font-bold">{money(price.final)}</span>
                {price.discount > 0 && (
                  <>
                    <span className="text-[15px] text-[#fb2e86] line-through">
                      {money(price.original)}
                    </span>
                    <span className="rounded-full bg-[#fb2e86] px-2 py-0.5 text-[11px] text-white">
                      -{price.discount}%
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Color */}
            {colors.length > 0 && (
              <div className="mb-3.5">
                <span className="mb-1.5 block text-sm font-bold">Color</span>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      title={c}
                      aria-label={c}
                      onClick={() => selectColor(c)}
                      style={{ background: c }}
                      className={cx(
                        "h-[22px] w-[22px] rounded-full border-2 border-white",
                        c === color
                          ? "shadow-[0_0_0_2px_#fb2e86]"
                          : "shadow-[0_0_0_1px_#d5d5e5]",
                      )}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            {sizesForColor.length > 0 && (
              <div className="mb-3.5">
                <span className="mb-1.5 block text-sm font-bold">Size</span>
                <div className="flex flex-wrap gap-2">
                  {sizesForColor.map((s) => (
                    <button
                      key={s.size}
                      type="button"
                      disabled={s.stock === 0}
                      onClick={() => selectSize(s.size)}
                      className={cx(
                        "min-w-[38px] border px-2.5 py-1.5 text-[13px] disabled:cursor-not-allowed disabled:line-through disabled:opacity-40",
                        s.size === size
                          ? "border-[#151875] bg-[#151875] text-white"
                          : "border-[#d5d5e5] bg-white text-[#151875]",
                      )}
                    >
                      {s.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="my-3 text-sm leading-relaxed text-[#a9acc6]">
              {product.description}
            </p>

            <p
              className={cx(
                "mb-3.5 text-[13px]",
                stock > 0 ? "text-[#1a9d55]" : "text-[#e53935]",
              )}
            >
              {stock > 0 ? `In stock (${stock} available)` : "Out of stock"}
            </p>

            {/* Actions */}
            <div className="mb-4 flex items-center gap-3.5">
              <div className="flex items-center border border-[#d5d5e5]">
                <button
                  type="button"
                  className="h-[34px] w-[30px] text-base"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span className="min-w-[28px] text-center text-sm">{qty}</span>
                <button
                  type="button"
                  className="h-[34px] w-[30px] text-base"
                  onClick={() => setQty((q) => Math.min(stock || 1, q + 1))}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={stock === 0}
                onClick={addToCart}
                className="px-3.5 py-2 text-[15px] font-semibold hover:text-[#fb2e86] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Add To Cart
              </button>

              <button
                type="button"
                aria-label="Add to wishlist"
                onClick={() => setWished((w) => !w)}
                className={cx(
                  "h-8 w-8 rounded-full bg-[#f6f4fd] text-base",
                  wished ? "text-[#fb2e86]" : "text-[#151875]",
                )}
              >
                {wished ? "♥" : "♡"}
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <strong>SKU:</strong> {selectedVariant?.sku ?? product.code}
              </p>
              {product.brand && (
                <p>
                  <strong>Brand:</strong> {product.brand.name}
                </p>
              )}
              {product.category && (
                <p>
                  <strong>Categories:</strong>{" "}
                  <Link
                    href={`/products?categoryId=${product.category.id}`}
                    className="underline"
                  >
                    {product.category.name}
                  </Link>
                </p>
              )}
              <p className="flex items-center gap-2">
                <strong>Share</strong>
                <span className="h-2.5 w-2.5 rounded-full bg-[#151875]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#fb2e86]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3a6ee8]" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Tabs section ---------- */}
      <section className="bg-[#f6f4fd] pb-20 pt-[72px]">
        <div className="mx-auto w-full max-w-[1170px] px-4">
          <div className="mb-8 flex flex-wrap gap-10" role="tablist">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cx(
                  "pb-1 text-lg font-semibold text-[#151875]",
                  tab === key && "underline underline-offset-[6px]",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="text-sm leading-[1.8] text-[#a9acc6]">
            {tab === "description" && (
              <>
                <h3 className="mb-2.5 mt-5 text-lg font-semibold text-[#151875]">
                  About this product
                </h3>
                <p>{product.description}</p>
                <h3 className="mb-2.5 mt-5 text-lg font-semibold text-[#151875]">
                  More details
                </h3>
                <ul>
                  {[
                    `Brand: ${product.brand?.name ?? "—"}`,
                    `Category: ${product.category?.name ?? "—"}`,
                    `Product code: ${product.code}`,
                    `Available colors: ${colors.join(", ") || "—"}`,
                  ].map((line) => (
                    <li key={line} className="flex gap-3 py-1.5">
                      <span className="text-[#151875]">→</span>
                      {line}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {tab === "additional" && (
              <table className="w-full max-w-[520px] border-collapse">
                <tbody>
                  {[
                    ["Code", product.code],
                    ["Brand", product.brand?.name ?? "—"],
                    ["Category", product.category?.name ?? "—"],
                    ["Colors", colors.join(", ") || "—"],
                    ["Sizes", allSizes.join(", ") || "—"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-[#e3e1f0]">
                      <th className="px-3 py-2.5 text-left font-semibold text-[#151875]">
                        {k}
                      </th>
                      <td className="px-3 py-2.5 text-left text-[#151875]">
                        {v}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "reviews" && (
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Stars value={product.rating} />
                  <span className="text-xs text-[#8a8fb9]">
                    {product.rating.toFixed(1)} · {product.reviewsCount} review
                    {product.reviewsCount === 1 ? "" : "s"}
                  </span>
                </div>
                {product.reviewsCount === 0 && <p>No reviews yet.</p>}
              </div>
            )}

            {tab === "video" && <p>No video available for this product.</p>}
          </div>
        </div>
      </section>
    </>
  );
}

function Hero() {
  return (
    <div className="bg-[#f6f4fd] pb-12 pt-14">
      <div className="mx-auto w-full max-w-[1170px] px-4">
        <h2 className="mb-2 text-[28px] font-bold text-[#151875]">
          Product Details
        </h2>
        <nav className="text-[13px] text-black">
          <Link href="/">Home</Link> . <Link href="/products">Pages</Link> .{" "}
          <span className="text-[#fb2e86]">Product Details</span>
        </nav>
      </div>
    </div>
  );
}
