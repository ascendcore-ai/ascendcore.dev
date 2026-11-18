import { Button } from "@/components/ui/button";
import { Brain, Workflow, LineChart, Shield, FileText, ArrowRight, ExternalLink } from "lucide-react";

const featuredProduct = {
  name: "Open Layout",
  badge: "Flagship Product · Live Beta",
  href: "https://openlayout.ascendcore.dev",
  description:
    "Figma-like visual PDF template designer and sub-50ms Rust + Typst document generation API. Bind dynamic JSON schemas, reconstruct legacy PDFs with Gemini AI, and automate Bills of Lading, invoices, and reports at scale.",
  highlights: [
    "Rust + Typst (~15ms)",
    "Visual Canvas",
    "AI PDF Import",
    "REST API & MCP",
    "Zero Data Retention",
  ],
  icon: FileText,
};

const products = [
  {
    name: "NeuralFlow",
    description:
      "Built with precision engineering—intelligent workflow automation delivered at lightning speed without compromising quality.",
    icon: Workflow,
    iconBgClass: "bg-primary/10",
    iconColorClass: "text-primary",
  },
  {
    name: "InsightEngine",
    description:
      "Cutting-edge analytics platform crafted by senior engineers to transform complex data into clear, actionable insights.",
    icon: LineChart,
    iconBgClass: "bg-secondary/10",
    iconColorClass: "text-secondary",
  },
  {
    name: "CogniCore",
    description:
      "Production-ready AI infrastructure built with enterprise-grade architecture and rigorous code quality standards.",
    icon: Brain,
    iconBgClass: "bg-accent/10",
    iconColorClass: "text-accent",
  },
  {
    name: "SecureAI",
    description:
      "High-performance security suite engineered for speed—real-time threat detection built by industry experts.",
    icon: Shield,
    iconBgClass: "bg-primary/10",
    iconColorClass: "text-primary",
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Premium software solutions built by elite engineers—shipped fast, built to last
          </p>
        </div>

        {/* Featured Product: Open Layout */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="group glass-card p-8 border-primary/30 hover:border-primary/60 transition-all duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                    <featuredProduct.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-full mb-1">
                      {featuredProduct.badge}
                    </span>
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {featuredProduct.name}
                    </h3>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {featuredProduct.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {featuredProduct.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-muted/60 border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Button asChild size="lg" className="gap-2">
                  <a
                    href={featuredProduct.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Launch Open Layout
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href={`${featuredProduct.href}/templates`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Browse 16 Templates
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="group glass-card p-8 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl ${product.iconBgClass} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <product.icon className={`w-7 h-7 ${product.iconColorClass}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* CTA */}
              <Button variant="ghost" className="group/btn p-0 h-auto text-primary hover:text-primary">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
