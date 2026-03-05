import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import homepageVideo from "@/assets/homepagevideo.png";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const quickLinks = [
  {
    title: "Services",
    description: "Explore our complete web design, development, and optimization offerings.",
    to: "/services",
    cta: "View Services",
  },
  {
    title: "Contact",
    description: "Talk directly with our team and get a practical project roadmap with timeline and scope.",
    to: "/contact",
    cta: "Contact Us",
  },
  {
    title: "About",
    description: "Learn how we plan, build, and launch high-performing websites for clients.",
    to: "/about",
    cta: "About Us",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-neon-cyan text-sm font-medium tracking-wide uppercase mb-3">Premium Experience</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-5">
                Modern Visuals With <span className="gradient-text">Motion + Depth</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                We design websites that feel high-end and interactive using layered visuals, image stacking, animated accents,
                and clear typography that supports conversion.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="gradient-border rounded-xl p-4">
                  <p className="text-2xl font-bold gradient-text mb-1">01</p>
                  <p className="text-sm text-muted-foreground">Visual hierarchy built for clarity and impact</p>
                </div>
                <div className="gradient-border rounded-xl p-4">
                  <p className="text-2xl font-bold gradient-text mb-1">02</p>
                  <p className="text-sm text-muted-foreground">Animated interactions that feel smooth and intentional</p>
                </div>
              </div>
            </div>

            <div className="gradient-border rounded-2xl p-3 sm:p-4 bg-card/70">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={homepageVideo}
                  alt="Modern web design showcase"
                  className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Build Faster With A <span className="gradient-text">Clear Plan</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every project starts with strategy and ends with measurable outcomes. Choose where you want to go next.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickLinks.map((item) => (
              <article key={item.title} className="gradient-border rounded-xl p-6 md:p-7">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground mb-5">{item.description}</p>
                <Button asChild variant="outline-neon" className="w-full sm:w-auto">
                  <Link to={item.to}>{item.cta}</Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="gradient-border rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row gap-6 lg:gap-12 items-start lg:items-center justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Ready To Start Your Project?</h2>
              <p className="text-muted-foreground">
                Get a free consultation with a roadmap for design, development, SEO, and launch.
              </p>
            </div>
            <Button asChild variant="gradient" size="lg" className="w-full sm:w-auto">
              <Link to="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
