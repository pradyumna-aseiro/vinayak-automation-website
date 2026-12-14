import catalogue from "@/data/catalogue.json";
export type Block = { type: string; text?: string; rows?: string[][] };
export type Product = {
  slug: string;
  name: string;
  // Search title, when the name alone ("Belt Sway Switch") is too bare for a search result.
  seoTitle?: string;
  group: string;
  // Path under public/, or "" when no official photo exists ("Photo on request").
  image: string;
  // Manufacturer, when it differs from the category's brand.
  brand?: string;
  // Model or series codes a buyer may type into the part finder.
  models?: string[];
  // Slugs in the same category shown first under "Explore this range" (e.g. the solids
  // fork switch pointing to the liquid ones, which buyers otherwise never find).
  seeAlso?: string[];
  blocks: Block[];
  legacyIds: string[];
  source: string;
};
export type Category = {
  slug: string;
  name: string;
  headline: string;
  description: string;
  brand: string;
  image: string;
  selection: string[];
  products: Product[];
};
export const categories = catalogue as Category[];
export const site = {
  name: "Vinayak Automation Products",
  url: "https://www.vinayakautomation.com",
  email: "info@vinayakautomation.com",
  phone: "040-27804951",
  tel: "+914027804951",
  phones: [
    { label: "Landlines", numbers: ["040-27804951", "040-27805941"] },
    { label: "Sales", numbers: ["+91 9000 789 304", "+91 9000 789 305"] },
    { label: "Support", numbers: ["+91 9000 789 301", "+91 9000 789 302"] },
    { label: "Marketing", numbers: ["+91 9000 789 303"] },
  ],
  address:
    "No. 10-2-2/10, Meghana East End Apartment, West Marredpally, Secunderabad, Hyderabad, Telangana 500026",
  established: 2007,
};
export const productBrand = (c: Category, p: Product) => p.brand || c.brand;
// Search title. Buyers search make and model, and most names carry only the model
// ("TW series worm geared units"), so the make goes first unless already there.
export const productTitle = (c: Category, p: Product) => {
  if (p.seoTitle) return p.seoTitle;
  const name = c.slug === "field-instruments" ? `${p.name} · ${p.group}` : p.name;
  const brand = productBrand(c, p).replace(" Electronics", "");
  const short = brand.replace("CG-", "");
  // Panels are our own build, not a manufacturer's product.
  return c.slug === "control-panels" || name.includes(short) ? name : `${brand} ${name}`;
};
export const productUrl = (c: Category, p: Product) =>
  `/products/${c.slug}/${p.slug}`;
export const quoteUrl = (product?: string) =>
  product ? `/contact?product=${encodeURIComponent(product)}` : "/contact";
// Owner's WhatsApp (2026-11-29). "(from vinayakautomation.com)" lets sales
// count website leads that arrive on WhatsApp.
export const whatsappUrl = (product?: string) =>
  "https://wa.me/917893715471?text=" +
  encodeURIComponent(
    `Hello VAP, I'd like a quote${product ? ` for ${product}` : ""} (from vinayakautomation.com).`,
  );
// Index of the block productSummary draws its text from, or -1 for the fallback.
export const summaryBlockIndex = (p: Product) => {
  const para = p.blocks.findIndex((b) => b.type === "paragraph" && b.text);
  return para !== -1
    ? para
    : p.blocks.findIndex((b) => b.type === "feature" && b.text);
};
export const productSummary = (p: Product) =>
  p.blocks[summaryBlockIndex(p)]?.text ||
  `Explore ${p.name} and request selection support from Vinayak Automation Products.`;
// Slim card data for the part finder and product cards.
export const cardItem = (c: Category, p: Product, aliases: string[] = []) => ({
  slug: p.slug,
  name: p.name,
  group: p.group,
  brand: productBrand(c, p),
  category: c.name,
  href: productUrl(c, p),
  image: p.image,
  summary: productSummary(p),
  models: p.models ?? [],
  aliases,
});
// Legacy anchor ids each product card should carry on its category page.
export const aliasesFor = (c: Category) => {
  const owners: Record<string, string> = {};
  for (const p of c.products)
    for (const id of p.legacyIds) owners[id] ??= p.slug;
  return (p: Product) =>
    p.legacyIds.filter((id) => owners[id] === p.slug && id !== p.slug);
};
