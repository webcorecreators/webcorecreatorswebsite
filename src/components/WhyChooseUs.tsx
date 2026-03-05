import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BriefcaseBusiness, Handshake, Rocket, Wallet } from "lucide-react";

const reasons = [
  {
    icon: Handshake,
    title: "Direct Founder Communication",
    description: "No middle layers. You work directly with the people building your website.",
    highlight: "Clear updates",
  },
  {
    icon: BriefcaseBusiness,
    title: "Freelance Flexibility",
    description: "Scopes and timelines adapt quickly based on your business priorities.",
    highlight: "Agile workflow",
  },
  {
    icon: Wallet,
    title: "Better Value Than Agencies",
    description: "Lower overhead means premium quality with a more practical budget.",
    highlight: "Cost efficient",
  },
  {
    icon: Rocket,
    title: "Fast, Senior Execution",
    description: "Experienced hands move quickly from design to development to launch.",
    highlight: "Speed + quality",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-28 bg-section-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Work With Our <span className="gradient-text">Freelance Team</span>
          </h2>
          <p className="text-muted-foreground">
            We deliver agency-level quality with freelancer speed, transparency, and better cost control.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.12 }}
              className="gradient-border rounded-xl p-6 md:p-7 text-left"
            >
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                <reason.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-xs uppercase tracking-wide text-neon-cyan mb-2">{reason.highlight}</p>
              <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
