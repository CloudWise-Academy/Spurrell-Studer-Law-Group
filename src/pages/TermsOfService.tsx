import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Terms of Service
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
              <h2 className="text-3xl font-display font-bold mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                By accessing and using the Spurrell & Studer Law Group website ("Website"), you accept and agree to be bound by these Terms 
                of Service ("Terms"). If you do not agree to these Terms, please do not use our Website.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">No Attorney-Client Relationship</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                <strong>IMPORTANT:</strong> Visiting our Website, reading content, or using any calculators or assessment tools 
                does NOT create an attorney-client relationship. An attorney-client relationship is formed only through a signed 
                written agreement. Until such an agreement is executed, we have no duty to maintain confidentiality of your 
                communications, and you should not send us confidential information.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Not Legal Advice</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The information provided on this Website is for general informational purposes only and does not constitute legal 
                advice. Every legal situation is unique, and general information cannot substitute for personalized legal counsel. 
                Do not rely on Website content as legal advice for your specific situation. Always consult with a qualified attorney 
                regarding your particular circumstances.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Calculator and Assessment Tool Disclaimer</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Online calculators and assessment tools provided on this Website generate estimates based on general factors and 
                limited information. Results do not constitute legal advice, case evaluations, or predictions of outcomes. Actual 
                results may vary significantly based on facts, evidence, jurisdiction, and other factors. Use these tools for 
                informational purposes only.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">No Guarantee of Results</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Case results and testimonials displayed on this Website are specific to particular cases and do not guarantee or 
                predict outcomes for other cases. Every case is different, and results depend on unique facts, evidence, law, and 
                other factors. Past results do not guarantee future success.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Use of Website</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree to use this Website only for lawful purposes. You may not:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Violate any applicable local, state, national, or international law</li>
                <li>Transmit any malicious code, viruses, or harmful content</li>
                <li>Attempt to gain unauthorized access to our systems or networks</li>
                <li>Interfere with or disrupt the Website's functionality</li>
                <li>Use automated tools to scrape or copy Website content without permission</li>
                <li>Impersonate any person or entity or misrepresent your affiliation</li>
              </ul>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                All content on this Website, including text, graphics, logos, images, and software, is the property of Spurrell & Studer Law Group 
                Firm or its content suppliers and is protected by copyright, trademark, and other intellectual property laws. You 
                may not reproduce, distribute, modify, or create derivative works without our express written permission.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                To the fullest extent permitted by law, Spurrell & Studer Law Group shall not be liable for any indirect, incidental, special, 
                consequential, or punitive damages arising out of your use of or inability to use the Website, even if we have been 
                advised of the possibility of such damages. Some jurisdictions do not allow limitations on liability, so these 
                limitations may not apply to you.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Third-Party Links</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our Website may contain links to third-party websites. We do not endorse or control these external sites and are 
                not responsible for their content or practices. Your use of third-party websites is at your own risk.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                You agree to indemnify and hold harmless Spurrell & Studer Law Group, its attorneys, employees, and agents from any claims, 
                damages, losses, liabilities, and expenses (including attorneys' fees) arising out of your use of the Website or 
                violation of these Terms.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Governing Law and Jurisdiction</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                These Terms shall be governed by and construed in accordance with the laws of the State of Tennessee, without 
                regard to its conflict of law provisions. Any disputes arising under these Terms shall be resolved in the courts 
                of Washington County, Tennessee.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Modifications to Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We reserve the right to modify these Terms at any time. Changes will be posted on this page with an updated "Last 
                Updated" date. Your continued use of the Website after modifications constitutes acceptance of the updated Terms.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Severability</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue 
                in full force and effect.
              </p>

              <h2 className="text-3xl font-display font-bold mb-4 mt-12">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions about these Terms of Service, please contact us:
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

export default TermsOfService;
