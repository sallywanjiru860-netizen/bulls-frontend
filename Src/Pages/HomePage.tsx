import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { getProductCategories, getProducts } from "../Api/products";
import { CategoryRail } from "../Components/sections/CategoryRail";
import { HomeHero } from "../Components/sections/HomeHero";
import { ProductResults } from "../Components/sections/ProductResults";
import { StoryBanner } from "../Components/sections/StoryBanner";
import { CollectionExperience, getProductSort } from "../Components/sections/CollectionExperience";
import type { Product } from "../Types/Types";
import { useStorefront } from "../Context/StorefrontContext";
import { VISIT_ONLY_MODE } from "../Utils/storefrontMode";

export function HomePage({ shopMode = false }: { shopMode?: boolean }) {
  const { data } = useStorefront();
  const content = data?.siteContent.home;
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const sort = shopMode ? getProductSort(searchParams.get("sort")) : "newest";
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setPage(1);
  }, [category, search, shopMode, sort]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    const query = new URLSearchParams({
      limit: shopMode ? "24" : "8",
      page: shopMode ? String(page) : "1",
    });
    if (shopMode) {
      if (search) query.set("search", search);
      if (category) query.set("category", category);
      query.set("sort", sort);
    } else {
      query.set("featured", "true");
    }

    Promise.all([
      getProducts(query),
      getProductCategories(),
    ])
      .then(([productResponse, categoryResponse]) => {
        if (!active) return;
        setProducts((current) =>
          shopMode && page > 1
            ? [...current, ...productResponse.items]
            : productResponse.items,
        );
        setTotalPages(productResponse.pagination.pages);
        setTotalProducts(productResponse.pagination.total);
        setCategories(categoryResponse.items);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load products. Please try again.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [category, page, retryKey, search, shopMode, sort]);

  const heroProduct = products.find((product) => product.stockQuantity > 0);
  const differenceItems = VISIT_ONLY_MODE
    ? [
        { heading: "Browse online", body: "Explore product photos, prices, details, and listed availability before you visit." },
        { heading: "Buy in person", body: "The website is for browsing. Visit the boutique to see and purchase items." },
        { heading: "Ask before travelling", body: "Contact the shop to check availability or confirm the address before your visit." },
      ]
    : content?.differenceItems ?? [
        { heading: "Considered collection", body: "Find pieces selected for quality, versatility, and a little everyday joy." },
        { heading: "Simple, secure checkout", body: "Choose the payment and fulfilment option that works best for you." },
        { heading: "Here when you need us", body: "Get in touch with the shop for help with your order or a product." },
      ];

  return (
    <>
      {!shopMode && <HomeHero featuredProduct={heroProduct} />}
      {shopMode && (
        <CollectionExperience
          categories={categories}
          loading={loading}
          productsShown={products.length}
          totalProducts={totalProducts}
          onFiltersChanged={() => setPage(1)}
        />
      )}
      {!shopMode && <CategoryRail categories={categories} products={products} />}
      {!shopMode && (
        <section className="home-featured-section container mx-auto pt-[58px] pb-[66px] max-[760px]:pt-[42px] max-[760px]:pb-[48px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <div className="section-heading section-heading-row [margin-bottom:25px] [&_h2]:[margin:5px_0_0] [&_h2]:[font-family:var(--serif)] [&_h2]:[font-size:29px] [&_h2]:[font-weight:600] [&_h2]:[letter-spacing:-.04em] [display:flex] [align-items:flex-end] [justify-content:space-between] [&_h2]:[font-size:31px] max-[760px]:[align-items:flex-end] max-[760px]:[&_h2]:[font-size:25px] max-[760px]:[&.eyebrow]:[font-size:8px] max-[760px]:[&.subtle-link]:[max-width:110px] max-[760px]:[&.subtle-link]:[gap:4px] max-[760px]:[&.subtle-link]:[font-size:9px] max-[760px]:[&.subtle-link]:[text-align:right]">
            <div>
              <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{content?.featuredEyebrow || "A FEW GOOD FINDS"}</span>
                  <h2>{content?.featuredTitle || "Featured pieces"}</h2>
            </div>
            <Link to="/shop" className="subtle-link [display:inline-flex] [align-items:center] [gap:8px] [color:#62594f] [font-size:12px] [font-weight:700] [transition:color_.2s] [&:hover]:[color:#b27b27]">
              View the collection <ArrowRight size={15} />
            </Link>
          </div>
          <ProductResults
            products={products}
            loading={loading}
            error={error}
            onRetry={() => setRetryKey((value) => value + 1)}
            emptyTitle={content?.featuredEmptyTitle || "Fresh finds are on their way"}
            emptyDescription={content?.featuredEmptyText || "We’re preparing the collection. Browse the shop to see what’s available now."}
          />
        </section>
      )}
      {shopMode && (
        <section aria-label="Collection results" className="shop-results container mt-7 [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [min-height:440px] [padding-bottom:70px]">
          <ProductResults
            products={products}
            loading={loading}
            error={error}
            onRetry={() => setRetryKey((value) => value + 1)}
            emptyTitle={
              search
                ? content?.shopSearchEmptyTitle || "No pieces matched that search"
                : category
                  ? content?.shopCategoryEmptyTitle || "No pieces in this category yet"
                  : content?.shopEmptyTitle || "The collection is being refreshed"
            }
            emptyDescription={
              search
                ? content?.shopSearchEmptyText || "Try a different search, or browse all available pieces."
                : category
                  ? content?.shopCategoryEmptyText || "There are no products to show here right now. Please check back soon."
                  : content?.shopEmptyText || "There are no products to show here right now. Please check back soon."
            }
          />
          {!loading && !error && page < totalPages && (
            <div className="mt-[25px] flex justify-center">
              <button type="button" className="button button-light [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [background:#fff] [border-color:var(--line)] [&:hover:not(:disabled)]:[border-color:#d7b678] [&:hover:not(:disabled)]:[background:#fffaf0]" onClick={() => setPage((value) => value + 1)}>
                {content?.shopLoadMore || "Load more pieces"} <ArrowDownRight size={15} />
              </button>
            </div>
          )}
        </section>
      )}
      {!shopMode && (
        <>
          <StoryBanner />
          <section className="home-benefits-section container grid grid-cols-[1.3fr_repeat(3,1fr)] gap-5 py-[52px] max-[1020px]:grid-cols-4 max-[1020px]:gap-[14px] max-[760px]:grid-cols-2 max-[760px]:gap-x-3 max-[760px]:gap-y-3 max-[760px]:py-9 [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
            <div className="max-[760px]:col-span-full">
              <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{content?.differenceEyebrow || "THE BOUTIQUE DIFFERENCE"}</span>
              <h2 className="mt-2 max-w-[250px] font-serif text-[27px] leading-[1.15] tracking-[-.04em] max-[1020px]:text-[23px] max-[760px]:max-w-[330px] max-[760px]:text-[26px]">
                {content?.differenceTitle || "Little things,"} <em className="text-[#bd882f]">{content?.differenceAccent || "done thoughtfully."}</em>
              </h2>
            </div>
            {differenceItems.map((item, index) => (
              <div className="home-benefit-card flex flex-col items-start" key={item.heading}>
                <span className="home-benefit-icon mb-[11px] grid h-[40px] w-[40px] place-items-center rounded-full bg-[#f7ecd9] text-[#8d6326]">
                  {index === 0 ? <Sparkles size={19} /> : index === 1 ? <ShieldCheckIcon /> : <Truck size={19} />}
                </span>
                <strong className="mb-[5px] font-serif text-[15px]">{item.heading}</strong>
                <p className="mb-0 max-w-[220px] text-[10px] leading-[1.55] text-[#7e756c] max-[760px]:text-[9px]">{item.body}</p>
              </div>
            ))}
          </section>
          <section className="home-closing-cta container mb-12 flex min-h-36 items-center justify-between gap-5 rounded-[20px] border border-line bg-[#faf6f0] px-[38px] py-[31px] max-[760px]:mb-[35px] max-[760px]:min-h-[176px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:justify-center max-[760px]:gap-[17px] max-[760px]:p-[22px] [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
            <div>
              <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{content?.closingEyebrow || "YOUR NEXT FAVOURITE IS HERE"}</span>
              <h2 className="mb-0 mt-[6px] font-serif text-[27px] tracking-[-.03em] max-[760px]:text-[25px]">
                {content?.closingTitle || "Make room for"} <em className="text-[#ad7b2c]">{content?.closingAccent || "something lovely."}</em>
              </h2>
            </div>
            <Link className="inline-flex min-h-[45px] items-center justify-center gap-[9px] rounded-full bg-[#f0b64d] px-[21px] text-[13px] font-bold text-[#211d19] transition-[transform,background,box-shadow] hover:-translate-y-0.5 hover:bg-[#f6c469] hover:shadow-[0_7px_18px_#3b2b151c] focus-visible:outline-2 focus-visible:outline-[#b27b27] focus-visible:outline-offset-[3px]" to="/shop">
              {content?.closingCta || "Shop the collection"} <ArrowUpRight size={16} />
            </Link>
          </section>
        </>
      )}
    </>
  );
}

function ShieldCheckIcon() {
  return <span className="shield-check-mark [display:grid] [width:18px] [height:18px] [place-items:center] [border:1.7px_solid_currentColor] [border-radius:6px_6px_9px_9px] [font-size:12px] [font-weight:700]">✓</span>;
}
