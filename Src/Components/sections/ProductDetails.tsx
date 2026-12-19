import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../Types/Types";
import { formatKes } from "../../Utils/formatKes";
import { resolveMediaUrl } from "../../Api/storefront";
import { useStorefront } from "../../Context/StorefrontContext";
import { VisitShopPanel } from "./VisitShopPanel";
import { VISIT_ONLY_MODE } from "../../Utils/storefrontMode";

interface ProductDetailsProps {
  product: Product;
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  canBuy: boolean;
  added: boolean;
  onAddProduct: () => void;
}

export function ProductDetails({ product: selectedProduct, quantity, setQuantity, canBuy, added, onAddProduct }: ProductDetailsProps) {
  const { data } = useStorefront();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const images = selectedProduct.images ?? [];
  const image = images[selectedImageIndex];
  const store = data?.storefront;

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [selectedProduct.slug]);

  return (
    <section className="product-detail container [width:min(1200px,_calc(100%_-_64px))] [margin-inline:auto] max-[1020px]:[width:min(100%_-_44px,_920px)] max-[760px]:[width:calc(100%_-_32px)] max-[390px]:[width:calc(100%_-_24px)]">
          <div className="flex flex-wrap items-center gap-2 py-[26px] text-[10px] text-[#8a8177] [&_a:hover]:text-[#ae7a29] [&_span:last-child]:font-semibold [&_span:last-child]:text-[#3d352c] max-[760px]:py-[17px] max-[760px]:text-[9px]">
            <Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span>
            <span>{selectedProduct.name}</span>
          </div>
          <div className="grid grid-cols-[1fr_.82fr] gap-[clamp(32px,7vw,90px)] pb-[75px] max-[760px]:grid-cols-1 max-[760px]:gap-[18px] max-[760px]:pb-[42px]">
            <div>
              <div className="image-blank min-h-[430px] overflow-hidden rounded-[13px] max-[760px]:max-h-[390px] max-[760px]:min-h-[280px] [background:var(--surface-subtle)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover]">
                {image && <img className="h-full max-h-[620px] w-full object-cover" src={resolveMediaUrl(image)} alt={selectedProduct.name} />}
              </div>
              {images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Product images">
                  {images.map((productImage, index) => (
                    <button
                      key={`${productImage}-${index}`}
                      type="button"
                      onClick={() => setSelectedImageIndex(index)}
                      aria-label={`View ${selectedProduct.name} image ${index + 1}`}
                      aria-pressed={selectedImageIndex === index}
                      className={`h-[76px] w-[68px] shrink-0 overflow-hidden rounded-lg border-2 bg-[#f2efeb] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a77728] ${
                        selectedImageIndex === index ? "border-[#a77728]" : "border-transparent"
                      }`}
                    >
                      <img className="h-full w-full object-cover" src={resolveMediaUrl(productImage)} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="self-center py-5 max-[760px]:pt-0">
              <span className="eyebrow [color:#a77728] [font-size:10px] [font-weight:700] [letter-spacing:.16em] [line-height:1.5]">{selectedProduct.category}</span>
              <h2 className="mb-[13px] mt-[9px] font-serif text-[clamp(35px,4vw,48px)] font-semibold leading-[1.05] tracking-[-.045em] max-[760px]:text-[38px]">
                {selectedProduct.name}
              </h2>
              <div className="mb-5 flex items-center gap-3">
                <strong className="text-xl text-[#32271b]">{formatKes(selectedProduct.priceKes)}</strong>
                {selectedProduct.compareAtPriceKes && selectedProduct.compareAtPriceKes > selectedProduct.priceKes && (
                  <del className="text-[13px] text-[#a49b92]">{formatKes(selectedProduct.compareAtPriceKes)}</del>
                )}
              </div>
              <p className="whitespace-pre-line text-[13px] leading-[1.75] text-[#746b61]">
                {selectedProduct.description}
              </p>
              <p className={`my-5 flex items-center gap-[7px] text-[11px] font-semibold ${canBuy ? "text-[#477354]" : "text-[#a0463d]"}`}>
                <span className={`h-[7px] w-[7px] rounded-full ${canBuy ? "bg-[#538266]" : "bg-[#be5144]"}`} />
                {canBuy ? `${selectedProduct.stockQuantity} available` : "Currently unavailable"}
              </p>
              {selectedProduct.tags.length > 0 && (
                <div className="mb-[22px] flex flex-wrap gap-[7px]">
                  {selectedProduct.tags.map((tag) => (
                    <span className="rounded-full bg-[#f4f0e9] px-[10px] py-[6px] text-[9px] text-[#756a5e]" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {!VISIT_ONLY_MODE && (
                <>
                  <div className="flex gap-[11px]">
                    <div className="quantity-control detail-quantity [display:inline-flex] [height:27px] [align-items:center] [border:1px_solid_#e5ded5] [border-radius:999px] [background:#fff] [&_button]:[display:grid] [&_button]:[width:28px] [&_button]:[height:25px] [&_button]:[place-items:center] [&_button]:[border:0] [&_button]:[color:#625b53] [&_button]:[background:transparent] [&_button:disabled]:[opacity:.35] [&_span]:[min-width:20px] [&_span]:[color:#302b25] [&_span]:[font-size:11px] [&_span]:[text-align:center] [height:45px] [&_button]:[width:37px] [&_button]:[height:43px] [&_span]:[min-width:27px] [&_span]:[font-size:12px]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                        disabled={quantity <= 1}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQuantity((value) => Math.min(selectedProduct.stockQuantity, value + 1))}
                        disabled={quantity >= Math.min(selectedProduct.stockQuantity, 99)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <button type="button" className="button button-dark [display:inline-flex] [min-height:45px] [align-items:center] [justify-content:center] [gap:9px] [border:1px_solid_transparent] [border-radius:999px] [padding:0_21px] [color:var(--ink)] [background:var(--gold-bright)] [font-size:13px] [font-weight:700] [transition:background_.2s,_transform_.2s,_box-shadow_.2s] [&:hover:not(:disabled)]:[transform:translateY(-1px)] [&:hover:not(:disabled)]:[box-shadow:0_7px_18px_#3b2b151c] [&:hover:not(:disabled)]:[background:#f6c469] [color:#fff] [background:var(--ink)] [&:hover:not(:disabled)]:[color:var(--ink)] [&:hover:not(:disabled)]:[background:var(--gold-bright)]" onClick={onAddProduct} disabled={!canBuy}>
                      {added ? <Check size={17} /> : <ShoppingBag size={17} />}
                      {added ? "Added to your bag" : canBuy ? "Add to bag" : "Unavailable"}
                    </button>
                  </div>
                  <div className="mt-[19px] rounded-xl border border-[#eee5d9] bg-[#fffdfa] p-4 text-[11px] leading-[1.6] text-[#746b61]">
                    <h2 className="mb-2 flex items-center gap-2 font-semibold text-[#342d26]">
                      <Truck size={16} className="text-[#a77728]" /> Delivery & collection
                    </h2>
                    {store ? (
                      <div className="grid gap-1">
                        <p className="m-0">
                          Delivery fee: <strong className="text-[#342d26]">{formatKes(store.deliveryFeeKes)}</strong>
                        </p>
                        {store.freeDeliveryFromKes != null && (
                          <p className="m-0">
                            Free delivery on orders from <strong className="text-[#342d26]">{formatKes(store.freeDeliveryFromKes)}</strong>.
                          </p>
                        )}
                        <p className="m-0">
                          {store.pickupEnabled
                            ? "Pickup is available; collection details are confirmed after checkout."
                            : "Pickup is not currently offered at checkout."}
                        </p>
                      </div>
                    ) : (
                      <p className="m-0">Delivery and pickup options are confirmed at checkout.</p>
                    )}
                    <Link className="mt-2 inline-flex items-center gap-1 font-semibold text-[#8a642a] underline underline-offset-2" to="/delivery-returns">
                      Read delivery & returns information <ArrowRight size={13} />
                    </Link>
                  </div>
                </>
              )}
              {VISIT_ONLY_MODE && (
                <div className="mt-[19px]">
                  <VisitShopPanel title="Shop details" />
                </div>
              )}
              {!VISIT_ONLY_MODE && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-semibold text-[#8a642a]">
                  <Link className="underline underline-offset-2" to="/delivery-returns">Delivery and returns information</Link>
                  <Link className="underline underline-offset-2" to="/contact">Ask us about this piece</Link>
                </div>
              )}
            </div>
          </div>
        </section>
  );
}
