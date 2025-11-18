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
    <section id="contact" className="py-24 bg-muted/30 scroll-mt-28 md:scroll-mt-32">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Fill out the form and we'll get back to you within 1 hour during business hours. Or give us a call—we're here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-7xl mx-auto">
          {/* Contact Form - Takes up 3 columns */}
          <div className="lg:col-span-3">
            <Card className="p-8 md:p-10 border-border/50 shadow-lg bg-background">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">First Name *</label>
                    <Input 
                      name="firstName" 
                      placeholder="John" 
                      required 
                      className="h-12 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-foreground">Last Name *</label>
                    <Input 
                      name="lastName" 
                      placeholder="Doe" 
                      required 
                      className="h-12 rounded-lg"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Email *</label>
                  <Input 
                    name="email" 
                    type="email" 
                    placeholder="john.doe@example.com" 
                    required 
                    className="h-12 rounded-lg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Phone Number *</label>
                  <Input 
                    name="phone" 
                    type="tel" 
                    placeholder="(423) 555-0123" 
                    required 
                    className="h-12 rounded-lg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Tell Us About Your Case *</label>
                  <Textarea 
                    name="message"
                    placeholder="Share some details about your legal matter and how we can help you..."
                    className="min-h-40 rounded-lg resize-none"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  variant="hero" 
                  className="w-full h-14 text-lg rounded-lg" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Get Your Free Consultation"}
                </Button>
                
                <p className="text-sm text-muted-foreground text-center">
                  By submitting, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            </Card>
          </div>

          {/* Contact Details - Takes up 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-accent/10 to-primary/5 rounded-2xl p-8 border border-accent/20">
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background/80 shadow-sm">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Call us now</p>
                    <a href="tel:+14235550123" className="text-lg font-semibold text-foreground hover:text-accent transition-colors">
                      (423) 555-0123
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background/80 shadow-sm">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email us</p>
                    <a href="mailto:info@premierlaw.com" className="text-lg font-semibold text-foreground hover:text-accent transition-colors break-all">
                      info@premierlaw.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background/80 shadow-sm">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Visit us</p>
                    <address className="not-italic text-foreground/90">
                      123 Main Street<br />
                      Johnson City, TN 37601
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-background/80 shadow-sm">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Office hours</p>
                    <p className="text-foreground/90">Mon-Fri: 9AM-5PM</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Emergency appointments available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Fast Response Guarantee
              </h4>
              <p className="text-sm text-muted-foreground">
                We respond to all inquiries within 1 hour during business hours. Your case matters to us.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
