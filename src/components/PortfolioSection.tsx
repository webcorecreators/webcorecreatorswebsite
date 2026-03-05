import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  { title: "E-Commerce Platform", category: "Web Development" },
  { title: "SaaS Dashboard", category: "UI/UX Design" },
  { title: "Fitness App Landing", category: "Landing Page" },
  { title: "Restaurant Website", category: "Web Development" },
  { title: "Crypto Exchange", category: "Web App" },
  { title: "Travel Agency", category: "E-Commerce" },
];

const colors = [
  "from-neon-green/20 to-neon-cyan/20",
  "from-neon-cyan/20 to-neon-green/10",
  "from-neon-green/15 to-neon-cyan/25",
  "from-neon-cyan/15 to-neon-green/20",
  "from-neon-green/25 to-neon-cyan/15",
  "from-neon-cyan/20 to-neon-green/15",
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A showcase of our latest work and successful projects.
          </p>
        </div>
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${colors[i]} transition-transform duration-500 group-hover:scale-110`} />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-2">
                <span className="text-lg font-semibold text-foreground">{project.title}</span>
                <span className="text-sm text-neon-green">{project.category}</span>
              </div>
              <div className="absolute bottom-4 left-4 z-10 group-hover:opacity-0 transition-opacity">
                <span className="text-sm font-medium text-foreground/80">{project.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
