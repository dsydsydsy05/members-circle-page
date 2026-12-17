import { createFileRoute } from "@tanstack/react-router";
import { LightPage } from "@/components/light/LightSite";
import { SUPPLY_PRODUCTS } from "@/lib/supply";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [
    { title: "Supply Co. · The Room" },
    { name: "description", content: "The Room Supply Co. First drop coming soon." },
    { property: "og:title", content: "Supply Co. · The Room" },
    { property: "og:description", content: "The Room Supply Co. First drop coming soon." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ShopPage,
});

function ShopPage() {
  return <LightPage className="supply-page">
    <main className="supply-main" data-nav-tone="dark">
      <header className="supply-header">
        <h1>Supply Co.</h1>
        <p>Shop</p>
      </header>
      <div className="supply-layout">
        <aside className="supply-categories" aria-label="Drop status">
          <p>Drop 01</p>
          <p>{SUPPLY_PRODUCTS.length} items</p>
          <p className="supply-categories__all">Coming soon</p>
        </aside>
        <ul className="supply-grid" aria-label="Products">
          {SUPPLY_PRODUCTS.map((product, index) => <li key={product.id} className="supply-product">
            <div className="supply-product__visual">
              <img src={product.image} alt="" width={900} height={900} loading={index < 3 ? "eager" : "lazy"} decoding="async" />
            </div>
            <h2>Item {String(index + 1).padStart(2, "0")}</h2>
            <p>Coming soon</p>
          </li>)}
        </ul>
      </div>
    </main>
  </LightPage>;
}
