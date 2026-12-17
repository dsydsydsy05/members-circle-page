import tee from "@/assets/shop/supply-tee.webp.asset.json";
import hoodie from "@/assets/shop/supply-hoodie.webp.asset.json";
import cap from "@/assets/shop/supply-cap.webp.asset.json";
import tote from "@/assets/shop/supply-tote.webp.asset.json";
import notebook from "@/assets/shop/supply-notebook.webp.asset.json";
import lanyard from "@/assets/shop/supply-lanyard.webp.asset.json";

export type SupplyProduct = {
  id: string;
  /** Placeholder silhouette only: shown blurred, never named, until the real product is confirmed. */
  image: string;
};

/** Launch placeholders. Real names, categories and prices are not decided yet. */
export const SUPPLY_PRODUCTS: SupplyProduct[] = [tee, hoodie, cap, tote, notebook, lanyard].map((asset, index) => ({
  id: `item-${String(index + 1).padStart(2, "0")}`,
  image: asset.url,
}));
