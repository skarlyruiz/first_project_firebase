import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface HeroProps {
  headline: string;
  subheadline: string;
  callToAction: string;
  onCtaClick: () => void;
}

export default function Hero({
  headline,
  subheadline,
  callToAction,
  onCtaClick,
}: HeroProps) {
  const bgImage = PlaceHolderImages.find((img) => img.id === "hero-background");

  return (
    <section className="relative py-20 md:py-32 lg:py-40 bg-secondary/30">
        {bgImage && (
            <Image
                src={bgImage.imageUrl}
                alt={bgImage.description}
                fill
                className="object-cover object-center"
                data-ai-hint={bgImage.imageHint}
                quality={80}
                priority
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30"></div>
        <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-tight mb-6">
                {headline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
                {subheadline}
            </p>
            <Button size="lg" onClick={onCtaClick}>
                {callToAction}
            </Button>
            </div>
        </div>
    </section>
  );
}
