import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Palette, ShoppingCart, Zap } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Custom-built, high-performance websites tailored to your business goals and brand identity.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Intuitive, beautiful interfaces that keep users engaged and drive conversions.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Scalable online stores with seamless checkout experiences and inventory management.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your existing website for better SEO rankings and user experience.",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group gradient-border rounded-xl p-6 md:p-8 hover:translate-y-[-4px] transition-all duration-300 hover:glow-green"
    >
      <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-5">
        <service.icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
    </motion.div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-section-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to establish a powerful online presence.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
