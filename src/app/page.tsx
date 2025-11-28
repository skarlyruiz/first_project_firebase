"use client";

import { useState } from "react";
import AiOptimizer from "@/components/ai-optimizer";
import ConsultationForm from "@/components/consultation-form";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import ProductShowcase from "@/components/product-showcase";
import Testimonials from "@/components/testimonials";
import { Button } from "@/components/ui/button";

export type CopyContent = {
  headline: string;
  subheadline: string;
  callToAction: string;
};

export default function Home() {
  const [copy, setCopy] = useState<CopyContent>({
    headline: "Scalable Cloud Solutions for the Modern Enterprise",
    subheadline:
      "Drive innovation, optimize performance, and accelerate growth with our secure, enterprise-grade cloud platform.",
    callToAction: "Request a Consultation",
  });

  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header onCtaClick={() => setIsFormOpen(true)} />
      <main className="flex-1">
        <Hero
          headline={copy.headline}
          subheadline={copy.subheadline}
          callToAction={copy.callToAction}
          onCtaClick={() => setIsFormOpen(true)}
        />
        <ProductShowcase />
        <Testimonials />
        <section
          id="cta"
          className="py-20 sm:py-32 bg-background"
        >
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
              Ready to Elevate Your Infrastructure?
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
              Let's discuss how Enterprise Cloud Hub can help you achieve your business goals.
            </p>
            <Button size="lg" onClick={() => setIsFormOpen(true)}>
              {copy.callToAction}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <ConsultationForm isOpen={isFormOpen} onOpenChange={setIsFormOpen} />
      <AiOptimizer
        currentCopy={copy}
        onCopyUpdate={setCopy}
      />
    </div>
  );
}
