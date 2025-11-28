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
