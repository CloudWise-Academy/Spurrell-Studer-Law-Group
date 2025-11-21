import React from 'react';
import { Helmet } from 'react-helmet-async';
import { DirectAnswer } from '@/components/DirectAnswer';
import { IntakeForm } from '@/components/IntakeForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Scale, Shield, Gavel, FileText, Users, HeartPulse } from 'lucide-react';

const Home = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": "Johnson City Law Firm",
        "image": "https://www.johnsoncitylawfirm.com/logo.png",
        "@id": "https://www.johnsoncitylawfirm.com",
        "url": "https://www.johnsoncitylawfirm.com",
        "telephone": "+1-423-555-0123",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Main St",
            "addressLocality": "Johnson City",
            "addressRegion": "TN",
            "postalCode": "37604",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 36.3134,
            "longitude": -82.3535
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "09:00",
            "closes": "17:00"
        },
        "sameAs": [
            "https://www.facebook.com/johnsoncitylawfirm",
            "https://twitter.com/jclawfirm"
        ]
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Helmet>
                <title>Johnson City Law Firm | Bankruptcy, Criminal Defense, Family Law TN</title>
                <meta name="description" content="Trusted Johnson City lawyers for Bankruptcy, Divorce, Criminal Defense, and Personal Injury. Get a free consultation with our experienced Tennessee attorneys." />
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            </Helmet>

            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Scale className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold text-slate-900">Johnson City Law</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/bankruptcy" className="text-slate-600 hover:text-primary font-medium">Bankruptcy</Link>
                        <Link to="/family-law" className="text-slate-600 hover:text-primary font-medium">Family Law</Link>
                        <Link to="/criminal-defense" className="text-slate-600 hover:text-primary font-medium">Criminal Defense</Link>
                        <Link to="/personal-injury" className="text-slate-600 hover:text-primary font-medium">Personal Injury</Link>
                    </nav>
                    <Button className="hidden md:inline-flex">
                        <Phone className="mr-2 h-4 w-4" /> (423) 555-0123
                    </Button>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative bg-slate-900 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                            Legal Clarity in <span className="text-primary">Johnson City</span>
                        </h1>
                        <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                            Navigating Tennessee law shouldn't be a mystery. We provide direct answers and aggressive representation for Bankruptcy, Family Law, and Criminal Defense cases in Washington County.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="text-lg px-8">
                                Free Consultation
                            </Button>
                            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-slate-900">
                                Practice Areas
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Signals / Stats */}
            <section className="py-12 bg-white border-b border-slate-100">
                <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div className="text-4xl font-bold text-primary mb-2">20+</div>
                        <div className="text-slate-600">Years Experience</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                        <div className="text-slate-600">Cases Handled</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-primary mb-2">98%</div>
                        <div className="text-slate-600">Client Satisfaction</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                        <div className="text-slate-600">Support Available</div>
                    </div>
                </div>
            </section>

            {/* Practice Areas Hub */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Practice Areas</h2>
                        <p className="text-slate-600">
                            Specialized legal representation for the issues that matter most to Johnson City residents.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Bankruptcy */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                                <FileText className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Bankruptcy</h3>
                            <p className="text-slate-600 mb-6">
                                Stop creditor harassment and protect your assets under Chapter 7 or 13.
                            </p>
                            <DirectAnswer
                                title="TN Exemptions 2025"
                                answer="$5,000 Homestead (Single), $7.5k (Joint), $10k Personal Property."
                            />
                            <Link to="/bankruptcy" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>

                        {/* Family Law */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-rose-100 rounded-lg flex items-center justify-center mb-6">
                                <Users className="h-6 w-6 text-rose-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Family Law</h3>
                            <p className="text-slate-600 mb-6">
                                Compassionate guidance for divorce, custody, and adoption proceedings.
                            </p>
                            <DirectAnswer
                                title="Divorce Cooling-Off Period"
                                answer="60 days without children, 90 days with children (Tenn. Code Ann. § 36-4-101)."
                            />
                            <Link to="/family-law" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>

                        {/* Criminal Defense */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6">
                                <Gavel className="h-6 w-6 text-slate-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Criminal Defense</h3>
                            <p className="text-slate-600 mb-6">
                                Aggressive defense for DUI, drug charges, and felonies in Washington County.
                            </p>
                            <DirectAnswer
                                title="Criminal Process"
                                answer="Arrest -> General Sessions -> Grand Jury -> Criminal Court."
                            />
                            <Link to="/criminal-defense" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>

                        {/* Personal Injury */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
                                <HeartPulse className="h-6 w-6 text-amber-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Personal Injury</h3>
                            <p className="text-slate-600 mb-6">
                                Recover compensation for auto accidents, slips, and medical malpractice.
                            </p>
                            <DirectAnswer
                                title="Statute of Limitations"
                                answer="Tennessee has a strict 1-Year Statute of Limitations for personal injury claims."
                            />
                            <Link to="/personal-injury" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>

                        {/* Estate Planning */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
                                <Shield className="h-6 w-6 text-emerald-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Estate Planning</h3>
                            <p className="text-slate-600 mb-6">
                                Secure your legacy with Wills, Trusts, and Probate services.
                            </p>
                            <DirectAnswer
                                title="TN Trust Code 2025"
                                answer="Now includes provisions for Electronic Reporting and Special Purpose Entities."
                            />
                            <Link to="/estate-planning" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>

                        {/* Disability */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                            <div className="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                                <Scale className="h-6 w-6 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Disability</h3>
                            <p className="text-slate-600 mb-6">
                                Fighting for your SSDI and SSI benefits when you can't work.
                            </p>
                            <DirectAnswer
                                title="Approval Rates"
                                answer="TN approval rate is ~33%, significantly lower than the national average."
                            />
                            <Link to="/disability" className="text-primary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact / Intake Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">
                                Get the Legal Help You Need Today
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Don't face the legal system alone. Our experienced attorneys are ready to fight for your rights.
                                Fill out the form to get a free, confidential case evaluation.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Visit Our Office</h4>
                                        <p className="text-slate-600">123 Main St, Johnson City, TN 37604</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                                        <Phone className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Call Us 24/7</h4>
                                        <p className="text-slate-600">(423) 555-0123</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full">
                            <IntakeForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Johnson City Law</h4>
                            <p className="text-sm">
                                Dedicated to serving the people of East Tennessee with integrity and aggressive representation.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Practice Areas</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/bankruptcy" className="hover:text-white">Bankruptcy</Link></li>
                                <li><Link to="/family-law" className="hover:text-white">Family Law</Link></li>
                                <li><Link to="/criminal-defense" className="hover:text-white">Criminal Defense</Link></li>
                                <li><Link to="/personal-injury" className="hover:text-white">Personal Injury</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Resources</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/blog" className="hover:text-white">Legal Blog</Link></li>
                                <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
                                <li><Link to="/sitemap" className="hover:text-white">Sitemap</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
                            <p className="text-sm mb-2">123 Main St</p>
                            <p className="text-sm mb-2">Johnson City, TN 37604</p>
                            <p className="text-sm">(423) 555-0123</p>
                        </div>
                    </div>
                    <div className="border-t border-slate-800 pt-8 text-center text-sm">
                        &copy; {new Date().getFullYear()} Johnson City Law Firm. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
