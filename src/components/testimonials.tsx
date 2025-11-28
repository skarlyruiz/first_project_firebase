import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Testimonial } from "@/lib/types";

const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Enterprise Cloud Hub transformed our infrastructure, providing the scalability and reliability we needed to grow our business. Their support is top-notch!",
    name: "Jane Doe",
    title: "CTO, Innovate Inc.",
    avatarId: "avatar-1",
    companyLogoId: "logo-1",
    companyName: "Innovate Inc.",
  },
  {
    id: "2",
    quote:
      "The move to Enterprise Cloud Hub was seamless. We've seen a significant improvement in performance and a reduction in operational costs. Highly recommended.",
    name: "John Smith",
    title: "Head of Engineering, QuantumLeap Corp.",
    avatarId: "avatar-2",
    companyLogoId: "logo-2",
    companyName: "QuantumLeap Corp.",
  },
  {
    id: "3",
    quote:
      "Their AI and ML platform has been a game-changer for our data science team. The power and flexibility of their services are unmatched in the industry.",
    name: "Emily White",
    title: "Lead Data Scientist, Apex Solutions",
    avatarId: "avatar-3",
    companyLogoId: "logo-3",
    companyName: "Apex Solutions",
  },
];

export default function Testimonials() {
  const findImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id);

  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Trusted by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what our customers are saying about Enterprise Cloud Hub.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const avatar = findImage(testimonial.avatarId);
            const logo = findImage(testimonial.companyLogoId);
            return (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="flex-1 flex flex-col justify-between p-6">
                  <blockquote className="text-lg mb-6">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {avatar && (
                        <Avatar>
                          <AvatarImage
                            src={avatar.imageUrl}
                            alt={avatar.description}
                            data-ai-hint={avatar.imageHint}
                          />
                          <AvatarFallback>
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.title}
                        </p>
                      </div>
                    </div>
                    {logo && (
                      <div className="relative h-8 w-24">
                        <Image
                          src={logo.imageUrl}
                          alt={logo.description}
                          fill
                          className="object-contain"
                          data-ai-hint={logo.imageHint}
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
