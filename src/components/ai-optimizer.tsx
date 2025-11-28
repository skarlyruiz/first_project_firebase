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
