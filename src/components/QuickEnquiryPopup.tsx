import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const QuickEnquiryPopup = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = (nextOpen: boolean) => {
    setOpen(nextOpen);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const message = String(formData.get("message") || "");

    const text = [
      "Quick Enquiry",
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappNumber = "919146290025";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    toast.success("Opening WhatsApp...");
    handleClose(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl overflow-hidden border-0 bg-transparent p-0 shadow-none">
        <div className="gradient-border rounded-3xl p-[1px]">
          <div className="rounded-3xl bg-card/95 px-6 py-7 sm:px-8 sm:py-8 backdrop-blur">
            <DialogHeader>
              <DialogTitle className="text-2xl sm:text-3xl font-bold">
                Quick <span className="gradient-text">Enquiry</span>
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Tell us what you need and we will reply with a timeline, scope, and next steps.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input required name="name" placeholder="Full name" />
                <Input required type="email" name="email" placeholder="Work email" />
              </div>
              <Input name="phone" placeholder="Phone / WhatsApp (optional)" />
              <Textarea
                required
                name="message"
                placeholder="Project summary, timeline, and goals"
                className="min-h-[120px]"
              />
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">
                  We typically reply within 24 hours with a clear plan.
                </p>
                <Button type="submit" variant="gradient">
                  Send Enquiry
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickEnquiryPopup;
