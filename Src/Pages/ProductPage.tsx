import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getProductBySlug, getProducts } from "../Api/products";
import { ProductDetails } from "../Components/sections/ProductDetails";
import { PageHero } from "../Components/sections/PageHero";
import { ProductResults } from "../Components/sections/ProductResults";
import { useCart } from "../Context/CartContext";
import type { Product } from "../Types/Types";

export function ProductPage() {
  const { slug = "" } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [relatedLoading, setRelatedLoading] = useState(false);
  const [relatedError, setRelatedError] = useState<string | null>(null);
  const [relatedRetryKey, setRelatedRetryKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    getProductBySlug(slug)
      .then((response) => {
        if (active) setProduct(response.product);
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(
            requestError instanceof Error ? requestError.message : "Could not load this product.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!product) return;
    let active = true;
    setRelatedLoading(true);
    setRelatedError(null);
    const query = new URLSearchParams({
      category: product.category,
      limit: "8",
      sort: "newest",
    });
    getProducts(query)
      .then((response) => {
        if (!active) return;
        setRelatedProducts(
          response.items
            .filter((relatedProduct) => relatedProduct.slug !== product.slug)
            .slice(0, 4),
        );
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setRelatedError(
          requestError instanceof Error
            ? requestError.message
            : "Related products could not be loaded.",
        );
      })
      .finally(() => {
        if (active) setRelatedLoading(false);
      });
    return () => {
      active = false;
    };
  }, [product, relatedRetryKey]);

  if (loading) {
    return <div className="container page-state [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [display:flex] [min-height:380px] [flex-direction:column] [align-items:center] [justify-content:center] [gap:18px] [color:#71685f] [font-size:13px]"><span className="loading-spinner [width:20px] [height:20px] [border:2px_solid_#e9dfd0] [border-top-color:#b47d2b] [border-radius:50%] [animation:spin_.75s_linear_infinite]" /> Loading product…</div>;
  }
  if (error || !product) {
    return (
      <section className="container page-state [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)] [display:flex] [min-height:380px] [flex-direction:column] [align-items:center] [justify-content:center] [gap:18px] [color:#71685f] [font-size:13px]">
        <div className="inline-alert error-alert [display:flex] [align-items:flex-start] [gap:8px] [border:1px_solid] [border-radius:10px] [padding:12px_14px] [font-size:12px] [line-height:1.6] [color:#8e352e] [border-color:#efd0cb] [background:#fff5f3]">{error ?? "Product not found."}</div>
        <Link className="subtle-link [display:inline-flex] [align-items:center] [gap:8px] [color:#62594f] [font-size:12px] [font-weight:700] [transition:color_.2s] [&:hover]:[color:#b27b27]" to="/shop"><ArrowLeft size={15} /> Back to shop</Link>
      </section>
    );
  }

  const selectedProduct = product;
  const canBuy = selectedProduct.status === "active" && selectedProduct.stockQuantity > 0;
  function addProduct() {
    if (!canBuy) return;
    addToCart(selectedProduct, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <>
      <PageHero
        eyebrow={selectedProduct.category}
        title={selectedProduct.name}
        intro={selectedProduct.description}
        cta={{
          label: "Browse this category",
          to: `/shop?category=${encodeURIComponent(selectedProduct.category)}`,
        }}
      />
      <ProductDetails
        product={selectedProduct}
        quantity={quantity}
        setQuantity={setQuantity}
        canBuy={canBuy}
        added={added}
        onAddProduct={addProduct}
      />
      {(relatedLoading || relatedError || relatedProducts.length > 0) && (
        <section className="container mx-auto mb-16 [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">
                MORE TO EXPLORE
              </span>
              <h2 className="mb-0 mt-1 font-serif text-[26px] font-semibold tracking-[-.035em] max-[760px]:text-[22px]">
                More from {selectedProduct.category}
              </h2>
            </div>
            <Link className="shrink-0 text-[11px] font-semibold text-[#8a642a] underline underline-offset-2" to={`/shop?category=${encodeURIComponent(selectedProduct.category)}`}>
              View all
            </Link>
          </div>
          <ProductResults
            products={relatedProducts}
            loading={relatedLoading}
            error={relatedError}
            onRetry={() => setRelatedRetryKey((key) => key + 1)}
            emptyTitle="More pieces are on the way"
            emptyDescription="Check back soon for more from this collection."
          />
        </section>
      )}
    </>
  );
}
