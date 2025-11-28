
Este archivo contiene todos los archivos de tu proyecto para que puedas recrearlo en tu máquina local.
Copia el contenido de cada sección en un nuevo archivo con el nombre correspondiente.

================================================================================
File: .env
================================================================================

```

```

================================================================================
File: README.md
================================================================================

```md
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.
```

================================================================================
File: components.json
================================================================================

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

================================================================================
File: next.config.ts
================================================================================

```ts
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```

================================================================================
File: package.json
================================================================================

```json
{
  "name": "nextn",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack -p 9002",
    "genkit:dev": "genkit start -- tsx src/ai/dev.ts",
    "genkit:watch": "genkit start -- tsx --watch src/ai/dev.ts",
    "build": "NODE_ENV=production next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@genkit-ai/google-genai": "^1.20.0",
    "@genkit-ai/next": "^1.20.0",
    "@hookform/resolvers": "^4.1.3",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toast": "^1.2.6",
    "@radix-ui/react-tooltip": "^1.1.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "dotenv": "^16.5.0",
    "embla-carousel-react": "^8.6.0",
    "firebase": "^11.9.1",
    "genkit": "^1.20.0",
    "lucide-react": "^0.475.0",
    "next": "15.3.3",
    "patch-package": "^8.0.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.54.2",
    "recharts": "^2.15.1",
    "tailwind-merge": "^3.0.1",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "genkit-cli": "^1.20.0",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```

================================================================================
File: tailwind.config.ts
================================================================================

```ts
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['Inter', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
```

================================================================================
File: tsconfig.json
================================================================================

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

================================================================================
File: src/ai/dev.ts
================================================================================

```ts
import { config } from 'dotenv';
config();

import '@/ai/flows/optimize-landing-page-copy.ts';
```

================================================================================
File: src/ai/flows/optimize-landing-page-copy.ts
================================================================================

```ts
'use server';

/**
 * @fileOverview Optimizes landing page copy using AI to improve conversion rates.
 *
 * - optimizeLandingPageCopy - A function that optimizes the landing page copy.
 * - OptimizeLandingPageCopyInput - The input type for the optimizeLandingPageCopy function.
 * - OptimizeLandingPageCopyOutput - The return type for the optimizeLandingPageCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeLandingPageCopyInputSchema = z.object({
  headline: z
    .string()
    .describe('The current headline of the landing page.'),
  subheadline: z
    .string()
    .describe('The current subheadline of the landing page.'),
  callToAction: z
    .string()
    .describe('The current call to action text on the landing page.'),
  engagementData: z
    .string()
    .describe(
      'A summary of engagement data, including A/B testing results and conversion rates.'
    ),
});
export type OptimizeLandingPageCopyInput = z.infer<
  typeof OptimizeLandingPageCopyInputSchema
>;

const OptimizeLandingPageCopyOutputSchema = z.object({
  optimizedHeadline: z
    .string()
    .describe('The optimized headline for the landing page.'),
  optimizedSubheadline: z
    .string()
    .describe('The optimized subheadline for the landing page.'),
  optimizedCallToAction: z
    .string()
    .describe('The optimized call to action text for the landing page.'),
});
export type OptimizeLandingPageCopyOutput = z.infer<
  typeof OptimizeLandingPageCopyOutputSchema
>;

export async function optimizeLandingPageCopy(
  input: OptimizeLandingPageCopyInput
): Promise<OptimizeLandingPageCopyOutput> {
  return optimizeLandingPageCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeLandingPageCopyPrompt',
  input: {schema: OptimizeLandingPageCopyInputSchema},
  output: {schema: OptimizeLandingPageCopyOutputSchema},
  prompt: `You are an expert marketer specializing in optimizing landing page copy for enterprise businesses.

  Based on the following engagement data, suggest improvements to the headline, subheadline, and call to action to improve conversion rates.

  Engagement Data: {{{engagementData}}}

  Current Headline: {{{headline}}}
  Current Subheadline: {{{subheadline}}}
  Current Call to Action: {{{callToAction}}}

  Provide optimized versions of the headline, subheadline, and call to action that are more compelling and likely to increase conversions.
  The headline should capture attention and convey the value proposition clearly.
  The subheadline should expand on the headline and provide more detail about the benefits.
  The call to action should be clear, concise, and encourage users to take the desired action.
  `,
});

const optimizeLandingPageCopyFlow = ai.defineFlow(
  {
    name: 'optimizeLandingPageCopyFlow',
    inputSchema: OptimizeLandingPageCopyInputSchema,
    outputSchema: OptimizeLandingPageCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
```

================================================================================
File: src/ai/genkit.ts
================================================================================

```ts
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});
```

================================================================================
File: src/app/actions.ts
================================================================================

```ts
"use server";

import {
  optimizeLandingPageCopy,
  type OptimizeLandingPageCopyInput,
  type OptimizeLandingPageCopyOutput,
} from "@/ai/flows/optimize-landing-page-copy";

export async function getOptimizedCopy(
  input: OptimizeLandingPageCopyInput
): Promise<OptimizeLandingPageCopyOutput> {
  try {
    const result = await optimizeLandingPageCopy(input);
    return result;
  } catch (error) {
    console.error("Error optimizing copy:", error);
    throw new Error("Failed to get optimized copy from AI.");
  }
}
```

================================================================================
File: src/app/globals.css
================================================================================

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 17% 98%;
    --foreground: 224 71.4% 4.1%;
    --card: 0 0% 100%;
    --card-foreground: 224 71.4% 4.1%;
    --popover: 0 0% 100%;
    --popover-foreground: 224 71.4% 4.1%;
    --primary: 211 100% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 180 100% 40%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 211 100% 50%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 211 100% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 180 100% 45%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 211 100% 50%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}
```

================================================================================
File: src/app/layout.tsx
================================================================================

```tsx
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Enterprise Cloud Hub',
  description: 'Scalable Cloud Solutions for the Modern Enterprise',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
```

================================================================================
File: src/app/page.tsx
================================================================================

```tsx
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
```

================================================================================
File: src/components/ai-optimizer.tsx
================================================================================

```tsx
"use client";

import { getOptimizedCopy } from "@/app/actions";
import type { CopyContent } from "@/app/page";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bot, Loader2, Sparkles } from "lucide-react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface AiOptimizerProps {
  currentCopy: CopyContent;
  onCopyUpdate: (newCopy: CopyContent) => void;
}

const formSchema = z.object({
  engagementData: z.string().min(10, {
    message: "Please provide some engagement data.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiOptimizer({
  currentCopy,
  onCopyUpdate,
}: AiOptimizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [optimizedCopy, setOptimizedCopy] = useState<CopyContent | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      engagementData: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(async () => {
      try {
        const result = await getOptimizedCopy({
          ...currentCopy,
          engagementData: values.engagementData,
        });
        setOptimizedCopy({
          headline: result.optimizedHeadline,
          subheadline: result.optimizedSubheadline,
          callToAction: result.optimizedCallToAction,
        });
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Optimization Failed",
          description: "Could not get suggestions from the AI. Please try again.",
        });
      }
    });
  };

  const applyOptimizedCopy = () => {
    if (optimizedCopy) {
      onCopyUpdate(optimizedCopy);
      setIsOpen(false);
      setOptimizedCopy(null);
      form.reset();
      toast({
        title: "Copy Updated!",
        description: "The new AI-powered copy has been applied.",
      });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 z-50"
          aria-label="Optimize Copy with AI"
        >
          <Bot className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>AI Copy Optimizer</SheetTitle>
          <SheetDescription>
            Refine your landing page copy using AI based on performance data.
          </SheetDescription>
        </SheetHeader>
        <div className="py-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="engagementData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Engagement Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'A/B test showed 15% higher clicks on headline B, but lower conversion on the CTA. Users seem to drop off after the hero section.'"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Optimize Copy
              </Button>
            </form>
          </Form>

          {isPending && (
             <div className="mt-8 text-center text-muted-foreground">
                <Loader2 className="mx-auto h-8 w-8 animate-spin mb-2" />
                <p>Analyzing and optimizing your copy...</p>
            </div>
          )}

          {optimizedCopy && (
            <div className="mt-8 space-y-6">
              <h3 className="text-lg font-semibold">Suggested Improvements</h3>
              <div className="space-y-4 rounded-lg border p-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Headline
                  </p>
                  <p className="font-semibold">{optimizedCopy.headline}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Subheadline
                  </p>
                  <p>{optimizedCopy.subheadline}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Call to Action
                  </p>
                  <p className="font-semibold text-primary">
                    {optimizedCopy.callToAction}
                  </p>
                </div>
              </div>
              <Button onClick={applyOptimizedCopy} className="w-full">
                Apply Suggestions
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

================================================================================
File: src/components/consultation-form.tsx
================================================================================

```tsx
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";

interface ConsultationFormProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  company: z.string().min(2, { message: "Company name is required." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ConsultationForm({
  isOpen,
  onOpenChange,
}: ConsultationFormProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    startTransition(() => {
      // Simulate API call
      return new Promise((resolve) => setTimeout(resolve, 1000)).then(() => {
        console.log("Form submitted:", values);
        form.reset();
        onOpenChange(false);
        toast({
          title: "Consultation Requested!",
          description: "Our team will get back to you shortly.",
        });
      });
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Request a Consultation</DialogTitle>
          <DialogDescription>
            Fill out the form below, and one of our cloud experts will contact
            you.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Acme Inc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Business Email</FormLabel>
                  <FormControl>
                    <Input placeholder="john.doe@acme.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your project or needs..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" className="w-full sm:w-auto" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Request
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
```

================================================================================
File: src/components/footer.tsx
================================================================================

```tsx
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">Enterprise Cloud Hub</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Enterprise Cloud Hub. All rights reserved.
          </p>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

================================================================================
File: src/components/header.tsx
================================================================================

```tsx
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onCtaClick: () => void;
}

export default function Header({ onCtaClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Icons.logo className="h-7 w-7 text-primary" />
          <span className="font-bold text-xl tracking-tight">
            Enterprise Cloud Hub
          </span>
        </div>
        <Button onClick={onCtaClick}>Request a Consultation</Button>
      </div>
    </header>
  );
}
```

================================================================================
File: src/components/hero.tsx
================================================================================

```tsx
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
```

================================================================================
File: src/components/icons.tsx
================================================================================

```tsx
import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
};
```

================================================================================
File: src/components/product-showcase.tsx
================================================================================

```tsx
import {
  BrainCircuit,
  Database,
  Globe,
  HardDrive,
  Scaling,
  Server,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProductCategory } from "@/lib/types";

const productCategories: ProductCategory[] = [
  {
    name: "Compute",
    products: [
      {
        icon: Server,
        name: "Virtual Machines",
        description: "Scalable and secure virtual servers for any workload.",
        price: "from $10/mo",
      },
      {
        icon: Scaling,
        name: "Kubernetes Engine",
        description: "Managed Kubernetes for containerized applications.",
        price: "from $50/mo",
      },
      {
        icon: Globe,
        name: "Serverless Functions",
        description: "Run code without provisioning or managing servers.",
        price: "Pay-per-use",
      },
    ],
  },
  {
    name: "Storage",
    products: [
      {
        icon: HardDrive,
        name: "Object Storage",
        description: "Highly scalable and durable object storage for unstructured data.",
        price: "from $0.02/GB",
      },
      {
        icon: Database,
        name: "Managed Databases",
        description: "Fully managed SQL and NoSQL databases.",
        price: "from $15/mo",
      },
    ],
  },
  {
    name: "AI & ML",
    products: [
      {
        icon: BrainCircuit,
        name: "AI Platform",
        description: "Build, deploy, and scale machine learning models.",
        price: "Custom",
      },
      {
        icon: ShieldCheck,
        name: "Enterprise Security",
        description: "Comprehensive security solutions to protect your assets.",
        price: "from $100/mo",
      },
    ],
  },
];

export default function ProductShowcase() {
  return (
    <section id="products" className="py-20 sm:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Our Top Products
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A suite of enterprise-grade solutions designed for performance,
            security, and scalability.
          </p>
        </div>

        <Tabs defaultValue={productCategories[0].name} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-10">
            {productCategories.map((category) => (
              <TabsTrigger key={category.name} value={category.name}>
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent key={category.name} value={category.name}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.products.map((product) => (
                  <Card key={product.name} className="flex flex-col">
                    <CardHeader className="flex flex-row items-center gap-4 pb-4">
                      <product.icon className="h-10 w-10 text-primary" />
                      <CardTitle className="text-xl">{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between">
                      <p className="text-muted-foreground mb-4">
                        {product.description}
                      </p>
                      <p className="font-semibold text-right">{product.price}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
```

================================================================================
File: src/components/testimonials.tsx
================================================================================

```tsx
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
```

================================================================================
File: src/hooks/use-mobile.tsx
================================================================================

```tsx
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```

================================================================================
File: src/hooks/use-toast.ts
================================================================================

```ts
"use client"

// Inspired by react-hot-toast library
import * as React from "react"

import type {
  ToastActionElement,
  ToastProps,
} from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: ToasterToast["id"]
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: ToasterToast["id"]
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case "DISMISS_TOAST": {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      }
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, "id">

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { useToast, toast }
```

================================================================================
File: src/lib/placeholder-images.json
================================================================================

```json
{
  "placeholderImages": [
    {
      "id": "avatar-1",
      "description": "Avatar of Jane Doe",
      "imageUrl": "https://images.unsplash.com/photo-1557053908-4793c484d06f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx3b21hbiUyMHBvcnRyYWl0fGVufDB8fHx8MTc2NDI3NzgyNnww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "woman portrait"
    },
    {
      "id": "logo-1",
      "description": "Logo for Innovate Inc.",
      "imageUrl": "https://images.unsplash.com/photo-1760037034804-2dce280659e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bWluaW1hbGlzdCUyMGxvZ298ZW58MHx8fHwxNzY0Mjg0Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "minimalist logo"
    },
    {
      "id": "avatar-2",
      "description": "Avatar of John Smith",
      "imageUrl": "https://images.unsplash.com/photo-1636377985931-898218afd306?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjQyNTExNDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "man portrait"
    },
    {
      "id": "logo-2",
      "description": "Logo for QuantumLeap Corp.",
      "imageUrl": "https://images.unsplash.com/photo-1605898643907-844c2bfc764e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwbG9nb3xlbnwwfHx8fDE3NjQyMzQzMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "tech logo"
    },
    {
      "id": "avatar-3",
      "description": "Avatar of Emily White",
      "imageUrl": "https://images.unsplash.com/photo-1554727242-741c14fa561c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx3b21hbiUyMHNtaWxpbmd8ZW58MHx8fHwxNzY0MzI2NjU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "woman smiling"
    },
    {
      "id": "logo-3",
      "description": "Logo for Apex Solutions",
      "imageUrl": "https://images.unsplash.com/photo-1755435140567-3c9df5ceffa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGxvZ298ZW58MHx8fHwxNzY0MzI3NTA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "abstract logo"
    },
    {
      "id": "hero-background",
      "description": "Abstract background for hero section",
      "imageUrl": "https://images.unsplash.com/photo-1658604663578-04634f4cb897?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxhYnN0cmFjdCUyMGJhY2tncm91bmR8ZW58MHx8fHwxNzY0MjQ4MjU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "abstract background"
    }
  ]
}
```

================================================================================
File: src/lib/placeholder-images.ts
================================================================================

```ts
import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
```

================================================================================
File: src/lib/types.ts
================================================================================

```ts
import type { LucideIcon } from 'lucide-react';
import type { StaticImageData } from 'next/image';

export interface Product {
  icon: LucideIcon;
  name: string;
  description: string;
  price: string;
}

export interface ProductCategory {
  name: string;
  products: Product[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  title: string;
  avatarId: string;
  companyLogoId: string;
  companyName: string;
}
```

================================================================================
File: src/lib/utils.ts
================================================================================

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
***

**NOTA:** No incluí los archivos de la carpeta `src/components/ui` porque son los componentes estándar de `shadcn/ui`. En tu máquina local, puedes volver a generarlos fácilmente ejecutando este comando en tu terminal (después de instalar `Node.js` y `npm`):
`npx shadcn-ui@latest add [nombre-del-componente]`
Por ejemplo: `npx shadcn-ui@latest add button card input...` etc.
O puedes copiar el contenido de esos archivos desde el export que te preparé. Los voy a agregar a continuación para que tengas todo.

