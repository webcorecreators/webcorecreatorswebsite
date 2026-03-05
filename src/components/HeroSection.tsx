import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/coding-banner-1.svg",
    title: (
      <>
        We Build Websites That <span className="gradient-text text-glow">Drive Results</span>
      </>
    ),
    description: "ROI-focused, high-performance websites for modern businesses.",
  },
  {
    image: "/coding-banner-2.svg",
    title: (
      <>
        Clean Code. Fast Speed. <span className="gradient-text text-glow">Better Conversions</span>
      </>
    ),
    description: "From planning to deployment, every build is optimized for performance and growth.",
  },
  {
    image: "/coding-banner-3.svg",
    title: (
      <>
        Engineering + Design For <span className="gradient-text text-glow">Business Impact</span>
      </>
    ),
    description: "We blend UI/UX, development, and SEO to help your website perform at scale.",
  },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[activeSlide].image}
            src={slides[activeSlide].image}
            alt="Coding banner"
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 0.28, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-background/65" />
      </div>

      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-neon-green/5 blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-green/3 blur-[200px]" />
      </div>

      {/* Grid lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px"
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            key={`title-${activeSlide}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            {slides[activeSlide].title}
          </motion.h1>

          <motion.p
            key={`desc-${activeSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {slides[activeSlide].description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild variant="gradient" size="lg" className="text-base px-8">
              <Link to="/contact">Get Started</Link>
            </Button>
            <Button asChild variant="outline-neon" size="lg" className="text-base px-8">
              <Link to="/services">View Services</Link>
            </Button>
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeSlide === index ? "w-7 bg-neon-cyan" : "w-2.5 bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] w-20 h-20 rounded-2xl gradient-bg opacity-10 blur-sm hidden md:block"
      />
      <motion.div
        animate={{ y: [10, -15, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-[8%] w-16 h-16 rounded-full bg-neon-cyan/10 blur-sm hidden md:block"
      />
    </section>
  );
};

export default HeroSection;
