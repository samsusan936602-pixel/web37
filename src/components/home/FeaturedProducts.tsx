import { getFeaturedProducts } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/animations/FadeIn";

export function FeaturedProducts() {
  const featured = getFeaturedProducts(8);

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Handpicked"
          title="Featured Products"
          subtitle="Top-rated tools and accessories our customers love."
          center
        />
        <FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
