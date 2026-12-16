import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-32 text-center">
      <p className="font-display text-[8rem] leading-none text-accent-500 md:text-[12rem]">404</p>
      <h1 className="mt-4 font-display text-4xl text-brand-950">This page wandered off</h1>
      <p className="mt-3 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to shopping.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">
          Go home
        </Link>
        <Link href="/shop" className="btn-ghost text-brand-900">
          Browse the shop
        </Link>
      </div>
    </section>
  );
}
