import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

type PageBreadcrumbProps = {
  pageName: string;
  title: ReactNode;
  description: string;
};

const PageBreadcrumb = ({ pageName, title, description }: PageBreadcrumbProps) => {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-14 md:pb-16">
      <div
        className="absolute inset-0 bg-center bg-cover opacity-20"
        style={{ backgroundImage: "url('/placeholder.svg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/90 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-2 text-sm text-muted-foreground mb-5">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span>{pageName}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">{title}</h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">{description}</p>
        </div>
      </div>
    </section>
  );
};

export default PageBreadcrumb;
