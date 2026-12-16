"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cartTotals, orderText, useCartLines, useShop } from "@/lib/store";
import { site, whatsappLink } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/social-icons";

export function CartView() {
  const lines = useCartLines();
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  const clear = useShop((s) => s.clear);
  const { subtotal, count, freeDelivery } = cartTotals(lines);
  const [details, setDetails] = useState({ name: "", phone: "", address: "" });

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <div className="grid size-24 place-items-center rounded-full bg-sand">
          <ShoppingBag className="size-10 text-muted" />
        </div>
        <h2 className="font-display text-3xl">Your cart is empty</h2>
        <p className="text-muted">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="btn-primary">
          Continue shopping
        </Link>
      </div>
    );
  }

  // Customer details are appended to the WhatsApp message so the team can confirm delivery in one go.
  const base = orderText(lines);
  const extra = [details.name && `Name: ${details.name}`, details.phone && `Phone: ${details.phone}`, details.address && `Delivery address: ${details.address}`]
    .filter(Boolean)
    .join("\n");
  const orderHref = whatsappLink(extra ? `${base}\n\n${extra}` : base);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="hidden grid-cols-[1fr_140px_120px_40px] gap-4 border-b border-line pb-3 text-xs font-semibold uppercase tracking-widest text-muted md:grid">
          <span>Product</span>
          <span>Quantity</span>
          <span className="text-right">Total</span>
          <span />
        </div>
        <ul className="divide-y divide-line">
          {lines.map(({ product, qty }) => (
            <li key={product.slug} className="grid grid-cols-[1fr_auto] items-center gap-4 py-6 md:grid-cols-[1fr_140px_120px_40px]">
              <div className="flex items-center gap-4">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-sand">
                  <Image src={product.images[0]} alt={product.name} fill sizes="96px" className="object-cover" />
                </div>
                <div>
                  <Link href={`/product/${product.slug}`} className="font-medium hover:text-brand-700">
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted">{formatPrice(product.price)}</p>
                </div>
              </div>
              <div className="col-start-1 flex w-fit items-center rounded-full border border-line bg-white md:col-start-auto">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(product.slug, qty - 1)} className="p-3">
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(product.slug, qty + 1)} className="p-3">
                  <Plus className="size-3.5" />
                </button>
              </div>
              <span className="row-start-1 text-right font-semibold text-brand-900 md:row-start-auto">{formatPrice(product.price * qty)}</span>
              <button type="button" onClick={() => remove(product.slug)} aria-label={`Remove ${product.name}`} className="justify-self-end text-muted hover:text-danger">
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={clear} className="mt-4 text-sm font-semibold text-danger hover:underline">
          Clear cart
        </button>
      </div>

      <aside className="h-fit space-y-5 rounded-3xl bg-white p-7 ring-1 ring-line lg:sticky lg:top-32">
        <h2 className="font-display text-2xl">Order summary</h2>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Items ({count})</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd>{freeDelivery ? <span className="font-semibold text-brand-600">Free</span> : "Calculated on confirmation"}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-lg">
            <dt>Subtotal</dt>
            <dd className="font-bold text-brand-900">{formatPrice(subtotal)}</dd>
          </div>
        </dl>

        <fieldset className="space-y-3">
          <legend className="mb-2 text-sm font-semibold">Delivery details (optional)</legend>
          <input aria-label="Full name" placeholder="Full name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} className="input" />
          <input aria-label="Phone number" placeholder="Phone number" type="tel" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} className="input" />
          <textarea aria-label="Delivery address" placeholder="Delivery address" rows={2} value={details.address} onChange={(e) => setDetails({ ...details, address: e.target.value })} className="input resize-none" />
        </fieldset>

        <a href={orderHref} target="_blank" rel="noopener noreferrer" className="btn w-full bg-[#25D366] text-white hover:brightness-95">
          <WhatsAppIcon className="size-5" /> Send order on WhatsApp
        </a>
        <p className="text-center text-xs text-muted">
          Our team confirms availability, delivery fee and payment options before you pay. Prefer a call? {site.phone}
        </p>
      </aside>
    </div>
  );
}
