import { MessageCircle } from "lucide-react";

const WHATSAPP_PHONE = "919146290025";
const WHATSAPP_DEFAULT_MESSAGE = "Hi Webcore Creators, I want to discuss a project.";

const WhatsAppFloat = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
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
