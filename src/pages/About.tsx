import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import aboutImg from "@/assets/about img  .png";
import { BadgeCheck, Handshake, Target } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Outcome First",
    description: "Every decision is tied to a measurable business objective: leads, sales, speed, or retention.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Delivery",
    description: "Clean code, tested components, and dependable launch checklists keep projects stable and scalable.",
  },
  {
    icon: Handshake,
    title: "Transparent Collaboration",
    description: "Clear milestones, regular updates, and practical recommendations at each project stage.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <PageBreadcrumb
          pageName="About"
          title={
            <>
              About <span className="gradient-text">Webcore Creators</span>
            </>
          }
          description="We are a focused web team helping businesses launch modern, conversion-driven websites with strong performance and long-term maintainability."
        />

        <section className="pb-14 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="gradient-border rounded-2xl p-3 sm:p-4 bg-card/70">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={aboutImg}
                    alt="About team showcase"
                    className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent" />
                </div>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  A Team Focused On <span className="gradient-text">Results + Experience</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  We combine brand strategy, visual design, and engineering precision to deliver websites that look premium
                  and perform reliably.
                </p>
                <div className="gradient-border rounded-xl p-5">
                  <p className="text-sm text-neon-cyan mb-2">How we work</p>
                  <p className="text-muted-foreground">
                    Transparent communication, milestone-based delivery, and iterative design feedback from day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-section-bg">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
              Our Core <span className="gradient-text">Values</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => (
                <article key={value.title} className="gradient-border rounded-xl p-6">
                  <div className="w-11 h-11 rounded-lg gradient-bg flex items-center justify-center mb-4">
                    <value.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
