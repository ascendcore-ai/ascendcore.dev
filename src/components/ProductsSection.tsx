import { Button } from "@/components/ui/button";
import { Brain, Workflow, LineChart, Shield, ArrowRight, ExternalLink, Clock } from "lucide-react";

const featuredProducts = [
  {
    name: "Open Layout",
    badge: "Flagship Product · Live",
    href: "https://openlayout.dev",
    description:
      "Figma-like visual PDF template designer and sub-10ms Rust + Typst document generation API. Bind dynamic JSON schemas, reconstruct legacy PDFs with Gemini AI, and automate Bills of Lading, invoices, and reports at scale.",
    highlights: [
      "Rust + Typst (<10ms)",
      "Visual Canvas",
      "AI PDF Import",
      "REST API & MCP",
      "Zero Data Retention",
    ],
    logo: (
      <img
        src="/logos/openlayout.png"
        alt="Open Layout logo"
        className="w-14 h-14 rounded-xl object-cover group-hover:scale-110 transition-transform duration-300"
      />
    ),
    primaryCtaLabel: "Launch Open Layout",
    secondaryCta: {
      label: "Browse 26 Templates",
      href: "https://openlayout.dev/templates",
    },
  },
  {
    name: "StackCrafter",
    badge: "Featured Product · Live",
    href: "https://stackcrafter.app",
    description:
      "Visually configure and download zero-bloat, production-ready TypeScript boilerplates and Nx monorepos. Powered by Next.js 15, NestJS, Better-Auth, Prisma, and Drizzle with instant in-memory compilation.",
    highlights: [
      "Next.js 15 + NestJS",
      "Visual Stack Builder",
      "Prisma & Drizzle",
      "Better-Auth & JWT",
      "Nx Monorepo",
    ],
    logo: (
      <img
        src="/logos/stackcrafter.png"
        alt="StackCrafter logo"
        className="w-14 h-14 rounded-xl object-cover group-hover:scale-110 transition-transform duration-300"
      />
    ),
    primaryCtaLabel: "Launch StackCrafter",
    secondaryCta: {
      label: "Open Stack Builder",
      href: "https://stackcrafter.app/builder",
    },
  },
];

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

        {/* Featured Products (2-Column Grid) */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-6">
          {featuredProducts.map((product, index) => (
            <div
              key={product.name}
              className="group glass-card p-8 border-primary/30 hover:border-primary/60 transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div>
                {/* Logo & Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  {product.logo}
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-5 leading-relaxed">
                  {product.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-muted/60 border border-border text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button asChild size="sm" className="gap-2">
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {product.primaryCtaLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
                {product.secondaryCta && (
                  <Button variant="ghost" asChild className="group/btn p-0 h-auto text-primary hover:text-primary">
                    <a
                      href={product.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {product.secondaryCta.label}
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Products Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="group glass-card p-8 border-border/60 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div>
                {/* Icon & Coming Soon Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-xl ${product.iconBgClass} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <product.icon className={`w-7 h-7 ${product.iconColorClass}`} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    Coming Soon
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Status Footer */}
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground/80 select-none">
                <span>In active development</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
