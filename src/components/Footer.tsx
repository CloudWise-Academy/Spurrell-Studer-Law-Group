import { Scale } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold">Premier Law</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Trusted legal advocates serving Johnson City and surrounding areas for over 50 years. 
              Your rights, our priority.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#practice-areas" className="hover:text-accent transition-colors">Practice Areas</a></li>
              <li><a href="#attorneys" className="hover:text-accent transition-colors">Our Team</a></li>
              <li><a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Legal</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#privacy" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-accent transition-colors">Terms of Service</a></li>
              <li><a href="#disclaimer" className="hover:text-accent transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Premier Law Firm. All rights reserved.</p>
          <p className="mt-2 text-sm">
            The information on this website is for general information purposes only and is not legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
};
