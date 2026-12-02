import { useEffect, useState, type FormEvent } from "react";
import { ChevronDown, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { useStorefront } from "../../Context/StorefrontContext";
import { resolveMediaUrl } from "../../Api/storefront";

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
] as const;

export type ProductSort = (typeof sortOptions)[number]["value"];

function isProductSort(value: string | null): value is ProductSort {
  return sortOptions.some((option) => option.value === value);
}

export function getProductSort(value: string | null): ProductSort {
  return isProductSort(value) ? value : "newest";
}

export function CollectionExperience({
  categories,
  loading,
  productsShown,
  totalProducts,
  onFiltersChanged,
}: {
  categories: string[];
  loading: boolean;
  productsShown: number;
  totalProducts: number;
  onFiltersChanged: () => void;
}) {
  const { data } = useStorefront();
  const content = data?.siteContent.home;
  const shopHeroImage = data?.siteContent.images.shopHero;
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const sort = getProductSort(searchParams.get("sort"));
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  const title = search
    ? `Results for “${search}”`
    : category || content?.shopTitle || "The collection";
  const description = search
    ? content?.shopSearchText || "Browse matching pieces, or choose a category to narrow your search."
    : category
      ? (content?.shopCategoryText || "Explore pieces in {category}, or choose another category to see more.").replace("{category}", category)
      : content?.shopText || "Browse the full collection, or use the filters to find a particular kind of piece.";
  const hasActiveFilters = Boolean(search || category || sort !== "newest");

  function categoryUrl(nextCategory: string) {
    const next = new URLSearchParams(searchParams);
    if (nextCategory) next.set("category", nextCategory);
    else next.delete("category");
    const query = next.toString();
    return query ? `/shop?${query}` : "/shop";
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = new URLSearchParams(searchParams);
    const query = searchInput.trim();
    if (query) next.set("search", query);
    else next.delete("search");
    onFiltersChanged();
    setSearchParams(next);
  }

  function changeSort(value: string) {
    const next = new URLSearchParams(searchParams);
    const nextSort = getProductSort(value);
    if (nextSort === "newest") next.delete("sort");
    else next.set("sort", nextSort);
    onFiltersChanged();
    setSearchParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams(searchParams);
    next.delete("category");
    next.delete("search");
    next.delete("sort");
    setSearchInput("");
    onFiltersChanged();
    setSearchParams(next);
  }

  return (
    <>
      <section className="relative isolate w-full overflow-hidden border-b border-line bg-[linear-gradient(125deg,#fffdfa_0%,#f8f5f0_66%,#f8ebd3_150%)]">
        {shopHeroImage && (
          <>
            <img
              src={resolveMediaUrl(shopHeroImage)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#fffdfa]/75 via-[#fffdfa]/35 to-[#f8ebd3]/10"
            />
          </>
        )}
        {!shopHeroImage && (
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 size-[420px] rounded-full border border-gold/20 bg-[radial-gradient(circle_at_35%_35%,#fffdfa_0%,#f8ebd3_60%,transparent_72%)] max-[760px]:size-[250px]" />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[-135px] right-[22%] -z-10 size-[230px] rounded-full border border-gold/15 max-[760px]:hidden" />
        <div className="relative mx-auto w-[min(1200px,_calc(100%_-_64px))] py-9 max-[1020px]:w-[min(100%_-_44px,_920px)] max-[760px]:w-[calc(100%_-_32px)] max-[390px]:w-[calc(100%_-_24px)] max-[760px]:py-6">
          <nav className="mb-7 flex items-center gap-2 text-[11px] text-muted max-[760px]:mb-5" aria-label="Breadcrumb">
            <Link className="transition-colors hover:text-ink" to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-ink">Shop</span>
          </nav>
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_250px]">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-white/75 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.17em] text-ink">
                <Sparkles size={13} className="text-gold" />
                {content?.shopEyebrow || "A THOUGHTFUL EDIT"}
              </span>
              <h1 className="mb-2 mt-4 font-serif text-[clamp(34px,5vw,54px)] leading-[1.05] tracking-[-.05em] text-ink">
                {title}
              </h1>
              <p className="mb-0 max-w-[570px] text-[13px] leading-[1.7] text-muted">
                {description}
              </p>
            </div>
            <div className="relative hidden min-h-[175px] items-center justify-center md:flex" aria-hidden="true">
              <div className="absolute size-[166px] rotate-[-9deg] rounded-[36px] border border-white/80 bg-white/45 shadow-[0_14px_35px_#4b351513]" />
              <div className="relative grid size-[138px] place-items-center rounded-full border border-gold/25 bg-cream shadow-[0_10px_28px_#4b35151a]">
                <div className="grid size-[92px] place-items-center rounded-full bg-gold-pale text-gold">
                  <Sparkles size={38} strokeWidth={1.2} />
                </div>
                <span className="absolute -bottom-2 rounded-full border border-line bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-ink shadow-sm">
                  The boutique edit
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-7 w-[min(1200px,_calc(100%_-_64px))] rounded-[20px] border border-line bg-white px-5 pb-5 pt-4 shadow-[0_5px_20px_#2b211008] max-[1020px]:w-[min(100%_-_44px,_920px)] max-[760px]:mt-5 max-[760px]:w-[calc(100%_-_32px)] max-[390px]:w-[calc(100%_-_24px)] max-[760px]:px-4 max-[760px]:pb-4 max-[760px]:pt-3" aria-label="Collection filters">
        <div className="flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-4">
          <form className="min-w-0 flex-1" onSubmit={submitSearch} role="search" aria-label="Search the collection">
            <label htmlFor="collection-search" className="mb-2 block text-[10px] font-bold uppercase tracking-[.13em] text-muted">
              Find a favourite
            </label>
            <div className="flex h-11 min-w-0 overflow-hidden rounded-full border border-line bg-cream transition focus-within:border-gold focus-within:ring-4 focus-within:ring-gold/10">
              <Search className="ml-4 shrink-0 self-center text-soft" size={16} aria-hidden="true" />
              <input
                id="collection-search"
                className="min-w-0 flex-1 border-0 bg-transparent px-3 text-xs text-ink outline-none placeholder:text-soft"
                placeholder="Search by name or keyword"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
              {searchInput && (
                <button
                  type="button"
                  className="grid w-9 shrink-0 place-items-center text-muted transition hover:text-ink"
                  aria-label="Clear search input"
                  onClick={() => setSearchInput("")}
                >
                  <X size={15} />
                </button>
              )}
              <button type="submit" className="inline-flex shrink-0 items-center gap-2 bg-ink px-5 text-[11px] font-semibold text-white transition-colors hover:bg-green max-[390px]:px-3">
                Search
              </button>
            </div>
          </form>

          <label className="flex shrink-0 flex-col gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-muted max-[760px]:w-full">
            <span className="inline-flex items-center gap-1.5"><SlidersHorizontal size={13} /> Sort by</span>
            <span className="relative">
              <select
                className="h-11 w-[205px] appearance-none rounded-full border border-line bg-cream pl-4 pr-10 text-xs font-medium normal-case tracking-normal text-ink outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/10 max-[760px]:w-full"
                value={sort}
                onChange={(event) => changeSort(event.target.value)}
              >
                {sortOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" size={15} aria-hidden="true" />
            </span>
          </label>
        </div>

        <div className="mt-5 border-t border-line pt-4">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-muted">
            <span>Shop by category</span>
            <span className="h-px flex-1 bg-line" />
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1" aria-label="Filter by category">
            <Link
              aria-current={!category ? "page" : undefined}
              className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold transition-colors ${!category ? "border-ink bg-ink text-white" : "border-line bg-cream text-ink hover:border-gold hover:bg-gold-pale"}`}
              to={categoryUrl("")}
              onClick={onFiltersChanged}
            >
              Everything
            </Link>
            {categories.map((item) => (
              <Link
                aria-current={category === item ? "page" : undefined}
                className={`shrink-0 rounded-full border px-4 py-2 text-[10px] font-semibold transition-colors ${category === item ? "border-ink bg-ink text-white" : "border-line bg-cream text-ink hover:border-gold hover:bg-gold-pale"}`}
                to={categoryUrl(item)}
                onClick={onFiltersChanged}
                key={item}
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="mb-0 text-xs text-muted" aria-live="polite">
            {loading
              ? "Finding your next favourite…"
              : <>Showing <strong className="font-semibold text-ink">{Math.min(productsShown, totalProducts)}</strong> of <strong className="font-semibold text-ink">{totalProducts}</strong> {totalProducts === 1 ? "piece" : "pieces"}</>}
          </p>
          {hasActiveFilters && (
            <button type="button" className="text-[11px] font-semibold text-green underline decoration-green/30 underline-offset-4 transition hover:text-ink" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      </section>
    </>
  );
}
