import SmoothScroller from "./components/SmoothScroller";
import HeroSection from "./components/HeroSection";
import MarqueeBanner from "./components/MarqueeBanner";
import ChristmasMoment from "./components/ChristmasDecorations";
import WavingSanta from "./components/WavingSanta";
import CurvedTextSection from "./components/CurvedTextSection";
import CarouselSection from "./components/CarouselSection";
import MarqueeSection from "./components/MarqueeSection";
import StorytellingSection from "./components/StorytellingSection";
import CTASection from "./components/CTASection";
import AmazonSection from "./components/AmazonSection";
import { getProducts } from "../lib/shopify";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Fetch mueslis and makhanas from Shopify
  const mueslis = await getProducts(3, "Muesli");
  const makhanas = await getProducts(9, "Makhana");

  return (
    <SmoothScroller>
      {/* # Keep Santa outside the clipped main so he follows the viewport,
          and mount him only here so other routes never receive this decoration. */}
      <WavingSanta />
      <main className="overflow-hidden" style={{ background: "#FFF8F0" }}>
        {/* SECTION 1 — Hero with image sequence */}
        <HeroSection />

        <MarqueeBanner
          text="PREMIUM CRAFT MUESLI • 100% REAL INGREDIENTS • ZERO REFINED SUGAR • BOLD FLAVOURS"
          bgColor="#E30613"
          textColor="#ffffffff"
          speed={30}
          fontSize="0.85rem"
        />

        {/* # Replace the expired seasonal offer with a homepage Christmas scene. */}
        <ChristmasMoment />

        {/* SECTION 2 — Product Showcase */}
        <CurvedTextSection products={mueslis} />

        {/* SECTION 3 — Flavor Carousel */}
        <CarouselSection products={makhanas} />

        {/* SECTION 4 — Double Marquee */}
        <MarqueeSection />

        {/* SECTION 5 — Craft Story */}
        <StorytellingSection />

        {/* SECTION 6 — CTA */}
        <CTASection />

        {/* # Amazon storefront announcement sits between the closing CTA and footer. */}
        <AmazonSection />
      </main>
    </SmoothScroller>
  );
}
