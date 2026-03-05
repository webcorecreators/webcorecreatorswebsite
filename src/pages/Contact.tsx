import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import StackedShowcase from "@/components/StackedShowcase";
import { Mail, MapPin, PhoneCall } from "lucide-react";

const contactCards = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@webcorecreators.com",
    description: "Send your project details and expected timeline.",
  },
  {
    icon: PhoneCall,
    title: "Call",
    value: "+91 90000 00000",
    description: "Available Monday to Saturday, 10:00 AM to 7:00 PM.",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Remote-first team",
    description: "Serving clients across India, UAE, UK, and US time zones.",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <PageBreadcrumb
          pageName="Contact"
          title={
            <>
              Contact <span className="gradient-text">Our Team</span>
            </>
          }
          description="Share your goals, timeline, and requirements. We will send a practical action plan with next steps."
        />

        <section className="pb-12 md:pb-14">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Let&apos;s Build Something <span className="gradient-text">Memorable</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  Share your brand vision and project goals. We will return with a premium layout direction and rollout plan.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="gradient-border rounded-xl p-4">
                    <p className="text-sm text-neon-cyan mb-1">Quick response</p>
                    <p className="font-medium">Initial reply within 24 hours</p>
                  </div>
                  <div className="gradient-border rounded-xl p-4">
                    <p className="text-sm text-neon-cyan mb-1">Custom scope</p>
                    <p className="font-medium">Tailored milestones and delivery model</p>
                  </div>
                </div>
              </div>
              <StackedShowcase images={["/premium-4.svg", "/premium-1.svg", "/premium-3.svg"]} />
            </div>
          </div>
        </section>

        <section className="pb-8 md:pb-10">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contactCards.map((card) => (
                <article key={card.title} className="gradient-border rounded-xl p-6">
                  <div className="w-11 h-11 rounded-lg gradient-bg flex items-center justify-center mb-4">
                    <card.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h2 className="text-lg font-semibold mb-1">{card.title}</h2>
                  <p className="text-neon-cyan mb-2 break-all">{card.value}</p>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
