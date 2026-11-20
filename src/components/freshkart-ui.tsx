import { useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Clock3, Leaf, MapPin, Minus, Plus, ShoppingBag, Sparkles, Star, Truck, X } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cartSubtotal, categories, deliveryCharge, formatRupees, itemPrice, mockProducts, type Product, type ProductCategory } from "@/lib/shop";
import { useFreshKartStore } from "@/components/freshkart-store";

const areas = ["Alwarpet", "Adyar", "Anna Nagar", "Besant Nagar", "Mylapore", "Nungambakkam", "T. Nagar"];

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="FreshKart home" className="inline-flex shrink-0 items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-brand-foreground"><span aria-hidden className="text-lg font-extrabold">f.</span></span>
      {!compact && <span className="font-extrabold leading-none tracking-normal text-brand">freshkart<span className="text-foreground">.</span><span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.08em] text-muted-foreground">Fresh, right to you</span></span>}
    </Link>
  );
}

export function LocationPicker() {
  const [area, setArea] = useState(areas[2]);
  return (
    <label className="flex min-w-0 cursor-pointer items-center gap-2 border-l border-border pl-3 text-left">
      <MapPin className="size-4 shrink-0 text-primary" />
      <span className="min-w-0"><span className="block text-[10px] font-semibold uppercase text-muted-foreground">Delivering to</span>
        <select aria-label="Delivery area" value={area} onChange={(event) => setArea(event.target.value)} className="max-w-28 cursor-pointer truncate border-0 bg-transparent p-0 pr-4 text-xs font-bold text-foreground outline-none sm:max-w-none">
          {areas.map((option) => <option key={option} value={option}>{option}, Chennai</option>)}
        </select></span>
    </label>
  );
}

export function SiteHeader() {
  const { count } = useFreshKartStore();
  const location = useLocation();
  const active = location.pathname;
  return (
    <>
      <div className="bg-brand px-3 py-2 text-center text-xs font-semibold text-brand-foreground"><span className="inline-flex items-center gap-2"><Truck className="size-3.5" /> Fresh chicken at your door in 30 minutes <span className="hidden opacity-70 sm:inline">· freshly cut, always</span></span></div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Brand />
          <div className="ml-auto flex min-w-0 items-center gap-4 sm:ml-8"><LocationPicker /></div>
          <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-7 md:flex">
            <Link to="/products" className={`text-sm font-semibold transition-colors hover:text-primary ${active === "/products" ? "text-primary" : "text-muted-foreground"}`}>Shop</Link>
            <a href="/#how-it-works" className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">How it works</a>
            <Link to="/track-order" className={`text-sm font-semibold transition-colors hover:text-primary ${active === "/track-order" ? "text-primary" : "text-muted-foreground"}`}>Track order</Link>
          </nav>
          <Link to="/cart" aria-label={`Your cart, ${count} items`} className="relative ml-1 inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-card transition-colors hover:border-primary hover:text-primary">
            <ShoppingBag className="size-[18px]" />
            {count > 0 && <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-lime text-[10px] font-bold text-lime-foreground">{count}</span>}
          </Link>
        </div>
        <nav aria-label="Mobile navigation" className="flex items-center justify-around border-t border-border px-3 py-2 md:hidden">
          <Link to="/products" className="py-1 text-xs font-bold text-muted-foreground">Shop chicken</Link>
          <Link to="/track-order" className="py-1 text-xs font-bold text-muted-foreground">Track order</Link>
          <Link to="/cart" className="py-1 text-xs font-bold text-primary">Cart {count > 0 ? `· ${count}` : ""}</Link>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return <footer className="mt-20 border-t border-border bg-page"><div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
      <div><Brand /><p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">Thoughtfully sourced chicken, freshly prepared and delivered to your doorstep.</p><p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-success"><span className="size-2 rounded-full bg-success" /> Taking orders · Chennai</p></div>
      <div><p className="mb-4 text-sm font-bold">The shop</p><div className="space-y-3 text-sm text-muted-foreground"><Link className="block hover:text-primary" to="/products">Shop all cuts</Link><Link className="block hover:text-primary" to="/track-order">Track your order</Link><a className="block hover:text-primary" href="/#why-freshkart">Why FreshKart</a></div></div>
      <div><p className="mb-4 text-sm font-bold">Say hello</p><div className="space-y-3 text-sm text-muted-foreground"><a href="tel:+914400000000" className="block hover:text-primary">+91 44 0000 0000</a><a href="mailto:hello@freshkart.in" className="block hover:text-primary">hello@freshkart.in</a><p>Every day · 7am–10pm</p></div></div>
      <div><p className="mb-4 text-sm font-bold">For our team</p><div className="space-y-3 text-sm text-muted-foreground"><Link to="/admin/login" className="block hover:text-primary">Shop admin</Link><Link to="/delivery/login" className="block hover:text-primary">Delivery partner</Link></div></div>
    </div><div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:justify-between"><span>© 2026 FreshKart. Made fresh, delivered fast.</span><span>Freshness you can feel good about.</span></div>
  </div></footer>;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen"><SiteHeader /><main>{children}</main><SiteFooter /></div>;
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { items, addItem } = useFreshKartStore();
  const [grams, setGrams] = useState(500);
  const quantity = items.find((item) => item.productId === product.id && item.grams === grams)?.quantity ?? 0;
  const stepChoices = [250, 500, 1000];
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border/80 bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_14px_35px_-20px_var(--shadow-brand)]">
      <Link to="/products" aria-label={`View ${product.name}`} className="relative block aspect-[1.12/1] overflow-hidden bg-page">
        <img src={product.image} alt={product.name} loading={index > 2 ? "lazy" : "eager"} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
        <Badge variant="secondary" className="absolute left-3 top-3 border-0 bg-card/95 text-xs font-bold">{product.badge}</Badge>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-[10px] font-semibold"><span className="size-1.5 rounded-full bg-success" /> Fresh today</span>
      </Link>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3.5">
        <p className="text-[10px] font-bold uppercase text-primary">{product.category}</p><h3 className="mt-1 min-h-10 text-sm font-bold leading-5">{product.name}</h3>
        <p className="mt-1.5 min-h-9 text-xs leading-[18px] text-muted-foreground">{product.description}</p>
        <div className="mt-3 flex items-baseline gap-1.5"><span className="text-lg font-extrabold">{formatRupees(product.pricePerKg)}</span><span className="text-xs text-muted-foreground">/ kg</span></div>
        <div className="mt-3 flex items-center gap-1.5" role="group" aria-label={`Weight for ${product.name}`}>
          {stepChoices.map((choice) => <button key={choice} type="button" onClick={() => setGrams(choice)} aria-pressed={grams === choice} className={`flex-1 rounded border px-1 py-1.5 text-[11px] font-bold transition-colors ${grams === choice ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:border-primary/50"}`}>{choice < 1000 ? `${choice}g` : "1 kg"}</button>)}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div><span className="text-sm font-extrabold">{formatRupees(itemPrice(product, grams))}</span><span className="ml-1 text-[10px] text-muted-foreground">for {grams < 1000 ? `${grams}g` : "1 kg"}</span></div>
          {quantity === 0 ? <Button size="sm" variant="outline" onClick={() => addItem(product.id, grams)} className="h-8 gap-1 border-primary px-2.5 text-xs font-bold text-primary hover:bg-primary hover:text-primary-foreground"><Plus className="size-3.5" /> Add</Button> :
            <div className="flex h-8 items-center gap-3 rounded border border-primary bg-primary px-2 text-primary-foreground"><Button size="icon" variant="ghost" onClick={() => addItem(product.id, grams, -1)} aria-label={`Remove one ${product.name}`} className="size-6"><Minus className="size-3" /></Button><span className="min-w-3 text-center text-xs font-bold">{quantity}</span><Button size="icon" variant="ghost" onClick={() => addItem(product.id, grams)} aria-label={`Add one ${product.name}`} className="size-6"><Plus className="size-3" /></Button></div>}
        </div>
      </div>
    </article>
  );
}

export function PageIntro({ eyebrow, title, detail, children }: { eyebrow: string; title: string; detail?: string; children?: ReactNode }) {
  return <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-extrabold uppercase text-primary">{eyebrow}</p><h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>{detail && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{detail}</p>}</div>{children}</div>;
}

export function CartSummary({ buttonLabel = "Continue to checkout", onContinue }: { buttonLabel?: string; onContinue?: () => void }) {
  const { items, hydrated } = useFreshKartStore();
  const subtotal = hydrated ? cartSubtotal(items) : 0;
  const delivery = deliveryCharge(subtotal);
  const navigate = useNavigate();
  return <div className="rounded-lg border border-border bg-card p-5 sm:p-6"><h2 className="text-lg font-extrabold">Order summary</h2><p className="mt-1 text-xs text-muted-foreground">Just the good stuff, coming right up.</p>
    <div className="mt-5 space-y-3 border-b border-border pb-4 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatRupees(subtotal)}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="font-semibold">{delivery === 0 && subtotal > 0 ? <span className="text-success">Free</span> : formatRupees(delivery)}</span></div></div>
    {subtotal > 0 && subtotal < 499 && <p className="mt-3 text-xs text-muted-foreground">Add {formatRupees(499 - subtotal)} more for free delivery.</p>}
    <div className="mt-4 flex justify-between text-base font-extrabold"><span>Total</span><span>{formatRupees(subtotal + delivery)}</span></div>
    <Button className="mt-5 h-11 w-full" disabled={!hydrated || items.length === 0} onClick={onContinue ?? (() => void navigate({ to: "/checkout" }))}>{buttonLabel}<ArrowRight className="size-4" /></Button>
    <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-muted-foreground"><Check className="size-3.5 text-success" /> Secure, fresh and ready to go</div>
  </div>;
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) return <div className="rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center"><ShoppingBag className="mx-auto size-8 text-muted-foreground" /><h2 className="mt-3 font-bold">No cuts found</h2><p className="mt-1 text-sm text-muted-foreground">Try another search or pick a different cut.</p></div>;
  return <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>;
}

export function CategoriesStrip({ onSelect }: { onSelect?: (category: ProductCategory) => void }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">{categories.map((category, index) => <button key={category.name} type="button" onClick={() => onSelect?.(category.name)} className="group flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-left transition hover:border-primary/40 hover:shadow-sm sm:flex-col sm:items-stretch sm:gap-0 sm:p-0">
    <div className="aspect-square size-14 shrink-0 overflow-hidden rounded-md bg-page sm:size-auto sm:rounded-b-none"><img src={category.image} alt="" className="size-full object-cover transition-transform duration-300 group-hover:scale-105" loading={index > 3 ? "lazy" : "eager"} /></div>
    <div className="min-w-0 sm:px-3 sm:pb-3 sm:pt-2.5"><p className="truncate text-xs font-bold">{category.name}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">{category.note}</p></div>
  </button>)}</div>;
}

export function FreshnessStrip() {
  return <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">{[{ icon: Leaf, title: "A little more thoughtful", copy: "Carefully sourced from trusted local farms." }, { icon: Sparkles, title: "Prepared fresh, every day", copy: "Cleaned and cut by our skilled butchers." }, { icon: Truck, title: "At your door in 30 min", copy: "Our own local team delivers with care." }].map(({ icon: Icon, title, copy }) => <div key={title} className="flex items-center gap-4 bg-card px-5 py-5"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-primary"><Icon className="size-5" /></span><div><p className="text-sm font-extrabold">{title}</p><p className="mt-1 text-xs text-muted-foreground">{copy}</p></div></div>)}</div>;
}

export function FAQSection() {
  return <section aria-labelledby="faq-title" className="grid gap-7 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-extrabold uppercase text-primary">Good to know</p><h2 id="faq-title" className="mt-2 text-2xl font-extrabold sm:text-3xl">A few quick answers.</h2><p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Something else on your mind? Give our friendly team a call.</p><a href="tel:+914400000000" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary">+91 44 0000 0000 <ArrowRight className="size-4" /></a></div>
    <Accordion type="single" collapsible className="border-t border-border">{[{ q: "How fresh is the chicken?", a: "Our chicken is prepared fresh every day in our neighbourhood shop, then carefully packed for delivery." }, { q: "How long does delivery take?", a: "Most orders reach your doorstep in about 30 minutes, depending on your delivery area." }, { q: "Is there a minimum order?", a: "There's no minimum to place an order. Delivery is on us when your basket is ₹499 or more." }, { q: "How do I pay?", a: "Pay in cash when your delivery arrives. Online payments will be available soon." }].map((item, index) => <AccordionItem key={item.q} value={`faq-${index}`}><AccordionTrigger className="text-sm font-bold no-underline hover:no-underline">{item.q}</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
  </section>;
}

export function MobileTrustLine() {
  return <div className="flex items-center justify-center gap-2 text-xs font-semibold text-muted-foreground"><Clock3 className="size-4 text-primary" /> Freshly prepared to order <span>·</span><Star className="size-3.5 fill-lime text-lime-foreground" /> 4.9 from local kitchens</div>;
}

export function CategoryPills({ value, onChange }: { value: "All" | ProductCategory; onChange: (value: "All" | ProductCategory) => void }) {
  return <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter by chicken cut"><Button size="sm" variant={value === "All" ? "default" : "outline"} onClick={() => onChange("All")} className="shrink-0">All cuts</Button>{categories.map((category) => <Button key={category.name} size="sm" variant={value === category.name ? "default" : "outline"} onClick={() => onChange(category.name)} className="shrink-0">{category.name}</Button>)}</div>;
}

export function SearchProducts({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <div className="relative w-full sm:max-w-xs"><Input value={value} onChange={(event) => onChange(event.target.value)} aria-label="Search chicken cuts" placeholder="Search cuts, like boneless…" className="h-10 bg-card pr-9"/><ChevronDown className="pointer-events-none absolute right-3 top-3 size-4 rotate-[-90deg] text-muted-foreground"/></div>;
}