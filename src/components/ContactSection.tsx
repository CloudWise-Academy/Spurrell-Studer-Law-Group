import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    try {
      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name: `${firstName} ${lastName}`,
          email,
          phone,
          message,
        });

      if (error) throw error;

      toast({
        title: "Request Submitted",
        description: "We'll contact you within 1 hour during business hours.",
      });

      formRef.current?.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Submission Failed",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background scroll-mt-28 md:scroll-mt-32">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Your Free Consultation—Fast Response Guaranteed</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take the first step toward justice. We respond within 1 hour during business hours and keep you informed every step.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-8 border-border/50">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <Input name="firstName" placeholder="John" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <Input name="lastName" placeholder="Doe" required />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input name="email" type="email" placeholder="john.doe@example.com" required />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <Input name="phone" type="tel" placeholder="(423) 555-0123" required />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">How can we help?</label>
                <Textarea 
                  name="message"
                  placeholder="Tell us about your legal matter..."
                  className="min-h-32"
                  required
                />
              </div>

              <Button type="submit" size="lg" variant="hero" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Request Free Consultation"}
              </Button>
              
              <p className="text-sm text-muted-foreground text-center">
                We typically respond within 1 hour during business hours
              </p>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6 border-border/50 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Call Us</h3>
                  <p className="text-muted-foreground mb-2">Available 24/7 for emergencies. Honest case assessments—always.</p>
                  <a href="tel:4239286106" className="text-lg font-semibold text-accent hover:underline">
                    (423) 928-6106
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email Us</h3>
                  <p className="text-muted-foreground mb-2">Fast, detailed responses within 1 business day</p>
                  <a href="mailto:info@premierlawfirm.com" className="text-accent hover:underline">
                    info@premierlawfirm.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Visit Us</h3>
                  <p className="text-muted-foreground">
                    123 Main Street, Suite 400<br />
                    Johnson City, TN 37604
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Office Hours</h3>
                  <div className="text-muted-foreground">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 2:00 PM</p>
                    <p>Sunday: By appointment</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
