import { Scale } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Scale className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold">Spurrell & Studer Law Group</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Trusted legal advocates serving Johnson City and surrounding areas for over 50 years.
              Your rights, our priority.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="/about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="/our-process" className="hover:text-accent transition-colors">Our Process</a></li>
              <li><a href="/cost-and-fees" className="hover:text-accent transition-colors">Cost & Fees</a></li>
              <li><a href="/attorneys" className="hover:text-accent transition-colors">Our Team</a></li>
              <li><a href="/locations" className="hover:text-accent transition-colors">Locations</a></li>
              <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Resources</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="/blog" className="hover:text-accent transition-colors">Blog</a></li>
              <li><a href="/success-stories" className="hover:text-accent transition-colors">Success Stories</a></li>
              <li><a href="/faq" className="hover:text-accent transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-lg">Tools</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="/bankruptcy-calculator" className="hover:text-accent transition-colors">Bankruptcy Calculator</a></li>
              <li><a href="/disability-assessment" className="hover:text-accent transition-colors">SSDI Assessment</a></li>
              <li><a href="/injury-estimator" className="hover:text-accent transition-colors">Injury Estimator</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-center sm:text-left">
              © {new Date().getFullYear()} Spurrell & Studer Law Group. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-primary-foreground/60">
              <a href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="/terms-of-service" className="hover:text-accent transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="/sitemap" className="hover:text-accent transition-colors">Sitemap</a>
            </div>
          </div>
          <p className="mt-4 text-center text-primary-foreground/60 text-sm">
            The information on this website is for general information purposes only and is not legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
};
