import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import servicePageImg from "@/assets/service page .png";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Code2, Gauge, Palette, Search, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Code2,
    title: "Custom Website Development",
    description:
      "Fast, secure, and scalable websites built with modern frameworks and clean architecture for long-term growth.",
    items: ["Responsive frontend", "CMS or custom backend", "API integrations"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Conversion-driven interface design with clear hierarchy, brand consistency, and friction-free user flows.",
    items: ["Wireframes and prototypes", "Design system setup", "Mobile-first layouts"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description:
      "Storefronts optimized for sales with smooth checkout, product management, and payment integrations.",
    items: ["Catalog and filters", "Secure checkout", "Cart recovery support"],
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Improve Core Web Vitals and loading speed to increase search visibility and reduce bounce rate.",
    items: ["Image and asset optimization", "Code splitting", "Caching strategy"],
  },
  {
    icon: Search,
    title: "Technical SEO",
    description:
      "Strong on-page and technical SEO foundation so your site is crawlable, indexable, and ranked for the right intent.",
    items: ["Metadata and schema", "Content structure", "SEO audits and fixes"],
  },
];

const process = [
  {
    title: "Discovery and business goal mapping",
    description:
      "We understand your audience, competitors, offers, and KPIs to define a clear website direction before execution starts.",
  },
  {
    title: "UX planning and content architecture",
    description:
      "We structure pages, user journeys, and messaging hierarchy so visitors quickly find value and take action.",
  },
  {
    title: "Design and rapid feedback cycles",
    description:
      "We craft focused visual concepts, then iterate with you in short feedback loops to keep momentum and quality high.",
  },
  {
    title: "Development, QA, and speed testing",
    description:
      "We build responsive components, run cross-device testing, and optimize performance for smooth real-world usage.",
  },
  {
    title: "Launch and ongoing support",
    description:
      "After launch, we monitor performance, fix priority issues quickly, and support future improvements as your business grows.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <PageBreadcrumb
          pageName="Services"
          title={
            <>
              Detailed <span className="gradient-text">Web Services</span> For Business Growth
            </>
          }
          description="We handle strategy, design, development, and optimization so your website becomes a measurable growth channel."
        />

        <section className="pb-14 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="gradient-border rounded-2xl p-3 sm:p-4 bg-card/70">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={servicePageImg}
                    alt="Service design showcase"
                    className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Service Design With <span className="gradient-text">Premium Execution</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  Every service is delivered with strong visual craft, speed-first engineering, and scalable structure.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="gradient-border rounded-xl p-4">
                    <p className="text-sm text-neon-cyan mb-1">Design</p>
                    <p className="font-medium">Brand-aligned interfaces with conversion focus</p>
                  </div>
                  <div className="gradient-border rounded-xl p-4">
                    <p className="text-sm text-neon-cyan mb-1">Development</p>
                    <p className="font-medium">Fast and responsive implementation on all devices</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <article key={service.title} className="gradient-border rounded-2xl p-6 md:p-7 bg-card/70">
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wide text-neon-cyan">
                      <span>Service</span>
                      <span className="text-foreground/70">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="w-10 h-10 rounded-md gradient-bg flex items-center justify-center shrink-0">
                      <service.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>

                  <h2 className="text-xl font-semibold leading-tight mb-3">{service.title}</h2>
                  <p className="text-muted-foreground mb-5">{service.description}</p>

                  <div className="h-px w-full bg-border/70 mb-5" />

                  <ul className="space-y-2.5">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 text-neon-green shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-section-bg">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Our Delivery <span className="gradient-text">Process</span>
              </h2>
              <div className="max-w-3xl mx-auto">
                {process.map((step, index) => (
                  <div
                    key={step.title}
                    className={`sticky top-24 ${
                      index === 0 ? "" : "mt-6"
                    }`}
                    style={{ zIndex: index + 1 }}
                  >
                    <div className="gradient-border rounded-xl p-6 md:p-7 bg-card/90 backdrop-blur text-center">
                      <p className="text-sm text-neon-cyan mb-2">Step {index + 1}</p>
                      <h3 className="font-semibold text-xl mb-3">{step.title}</h3>
                      <p className="text-muted-foreground max-w-2xl mx-auto">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="gradient-border rounded-2xl p-7 md:p-10 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Need a custom scope and timeline?</h2>
                <p className="text-muted-foreground">Get a detailed project roadmap and quote based on your business requirements.</p>
              </div>
              <Button asChild variant="gradient" size="lg" className="w-full sm:w-auto">
                <Link to="/contact">Request Proposal</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
