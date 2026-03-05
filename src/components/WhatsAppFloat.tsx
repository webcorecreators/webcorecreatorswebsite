import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/?text=Hi%20Webcore%20Creators%2C%20I%20want%20to%20discuss%20a%20project."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[70] w-14 h-14 rounded-full gradient-bg text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
};

export default WhatsAppFloat;
