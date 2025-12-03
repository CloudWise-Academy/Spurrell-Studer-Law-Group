import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-muted-foreground">
                Last Updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto prose prose-lg max-w-none">
              <h2 className="text-3xl font-display font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Spurrell & Studer Law Group ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains 
                how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Information We Collect</h2>
              
              <h3 className="text-2xl font-semibold mb-3 mt-8">Personal Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Complete contact forms or request consultations</li>
                <li>Subscribe to our newsletter or updates</li>
                <li>Use our online calculators or assessment tools</li>
                <li>Communicate with us via email or phone</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Personal information may include your name, email address, phone number, mailing address, and information 
                about your legal matter or situation.
              </p>

              <h3 className="text-2xl font-semibold mb-3 mt-8">Automatically Collected Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                When you visit our website, we may automatically collect certain information about your device, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>IP address and browser type</li>
                <li>Operating system and device information</li>
                <li>Pages visited and time spent on pages</li>
                <li>Referring website or source</li>
                <li>Click patterns and navigation paths</li>
              </ul>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Respond to your inquiries and provide legal services</li>
                <li>Schedule consultations and communicate about your case</li>
                <li>Send you informational updates, newsletters, and marketing communications (with your consent)</li>
                <li>Improve our website and user experience</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Cookies and Tracking Technologies</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We use cookies and similar tracking technologies to track activity on our website and store certain information. 
                Cookies are files with small amounts of data that are sent to your browser from a website and stored on your device. 
                You can instruct your browser to refuse all cookies or indicate when a cookie is being sent. However, if you do not 
                accept cookies, you may not be able to use some portions of our website.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Disclosure of Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may share your information in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li><strong>With Your Consent:</strong> We may disclose your information with your explicit permission</li>
                <li><strong>Service Providers:</strong> We may share information with third-party vendors who perform services on our behalf</li>
                <li><strong>Legal Requirements:</strong> We may disclose information when required by law, court order, or legal process</li>
                <li><strong>Business Transfers:</strong> If we merge with or are acquired by another company, your information may be transferred</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                <strong>We do not sell your personal information to third parties.</strong>
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We implement appropriate technical and organizational security measures to protect your personal information. 
                However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to 
                use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Your Rights and Choices</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Access to your personal information</li>
                <li>Correction of inaccurate information</li>
                <li>Deletion of your information</li>
                <li>Objection to processing of your information</li>
                <li>Opting out of marketing communications</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-6">
                To exercise these rights, please contact us using the information provided below.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Third-Party Links</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content 
                of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information 
                from children under 18. If you become aware that a child has provided us with personal information, please contact us.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy 
                Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically 
                for any changes.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-muted/30 p-6 rounded-lg">
                <p className="text-muted-foreground mb-2"><strong>Spurrell & Studer Law Group</strong></p>
                <p className="text-muted-foreground mb-2">123 Main Street</p>
                <p className="text-muted-foreground mb-2">Johnson City, TN 37601</p>
                <p className="text-muted-foreground mb-2">Phone: (423) 555-0123</p>
                <p className="text-muted-foreground">Email: info@premierlaw.com</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
