import { useEffect, useState } from "react";

interface HeroSlideState {
  index: number;
  incomingIndex: number | null;
  transitioning: boolean;
}

export function useHeroSlideshow(images: string[]) {
  const [slide, setSlide] = useState<HeroSlideState>({
    index: 0,
    incomingIndex: null,
    transitioning: false,
  });
  const imagesKey = images.join("\n");
  const activeIndex = slide.index % images.length;

  useEffect(() => {
    setSlide({ index: 0, incomingIndex: null, transitioning: false });
  }, [imagesKey]);

  useEffect(() => {
    if (images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let active = true;
    let transitionFrame = 0;
    let transitionEnd = 0;
    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % images.length;
      const nextImage = new Image();
      const startTransition = () => {
        if (!active) return;
        setSlide({ index: activeIndex, incomingIndex: nextIndex, transitioning: false });
        transitionFrame = window.requestAnimationFrame(() => {
          if (active) {
            setSlide({ index: activeIndex, incomingIndex: nextIndex, transitioning: true });
          }
        });
        transitionEnd = window.setTimeout(() => {
          if (active) {
            setSlide({ index: nextIndex, incomingIndex: null, transitioning: false });
          }
        }, 2500);
      };
      nextImage.onload = startTransition;
      nextImage.onerror = startTransition;
      nextImage.src = images[nextIndex];
    }, 6000);

    return () => {
      active = false;
      window.clearTimeout(timer);
      window.cancelAnimationFrame(transitionFrame);
      window.clearTimeout(transitionEnd);
    };
  }, [activeIndex, images, imagesKey]);

  return {
    activeIndex,
    incomingIndex: slide.incomingIndex,
    transitioning: slide.transitioning,
  };
}
