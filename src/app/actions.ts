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
