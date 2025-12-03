import { Navigation } from "@/components/Navigation";
import { PracticeAreaBanner } from "@/components/PracticeAreaBanner";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Scale, Phone, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "@/styles/practice-areas.css";

const PoliceAbuse = () => {
    return (
        <div className="min-h-screen">
            <Navigation />
            <main>
                {/* Banner */}
                <PracticeAreaBanner
                    title="Police & Jail Abuse"
                    subtitle="We aim to hold public officials and law enforcement officers accountable for abuse and neglect."
                    backgroundImage="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=1600&q=80"
                    icon={ShieldAlert}
                />

                {/* Overview Section */}
                <section className="content-section practice-area-bg">
                    <div className="container px-4 mx-auto max-w-6xl relative z-10">
                        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                                    Giving Victims a Voice
                                </h2>
                                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                    Under the Constitutions of the United States and Tennessee, incarcerated persons are entitled to reasonable medical care and humane treatment. We are passionate about these rights and we aim to hold public officials and law enforcement officers accountable for abuse and neglect of persons they are required to protect. We have represented numerous clients whose family members have died while in police custody or in jail. We currently represent clients who have suffered terrible injury as a result of jailhouse abuse and medical neglect.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    These cases require lawyers willing to work hard and fearlessly against the powers of government seeking to deny clients the basic rights of decency and safety. We are selective about the cases we take, but we look forward to reviewing each potential case in detail with you.
                                </p>
                            </div>
                            <div className="space-y-6">
                                <div className="feature-box">
                                    <div className="flex items-start gap-4">
                                        <CheckCircle className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-xl mb-2 text-gray-900">Fearless Advocacy</h3>
                                            <p className="text-gray-600">Willing to stand up against government powers to protect your rights.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="feature-box">
                                    <div className="flex items-start gap-4">
                                        <Scale className="h-8 w-8 text-teal-700 flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-xl mb-2 text-gray-900">Proven Experience</h3>
                                            <p className="text-gray-600">Successfully represented victims of police custody deaths and jail abuse.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="stats-section py-16 relative z-10">
                    <div className="container px-4 mx-auto max-w-6xl relative z-10">
                        <h3 className="text-3xl font-bold mb-10 text-center text-white">Fighting for Justice</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="text-5xl font-bold text-amber-200 mb-3">Selective</div>
                                <p className="text-gray-200 text-lg">Carefully reviewing each potential case</p>
                            </div>
                            <div className="text-center border-x border-white/20">
                                <div className="text-5xl font-bold text-amber-200 mb-3">Dedicated</div>
                                <p className="text-gray-200 text-lg">Passionate about constitutional rights</p>
                            </div>
                            <div className="text-center">
                                <div className="text-5xl font-bold text-amber-200 mb-3">Fearless</div>
                                <p className="text-gray-200 text-lg">Not afraid to challenge government powers</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cases We Handle */}
                <section className="content-section section-light">
                    <div className="container px-4 mx-auto max-w-6xl">
                        <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
                            Types of Cases We Handle
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                "Police Custody Deaths",
                                "Jail Custody Deaths",
                                "Medical Neglect in Jail",
                                "Excessive Force",
                                "Wrongful Arrest",
                                "Civil Rights Violations",
                                "Jailhouse Abuse",
                                "Denial of Medical Care",
                                "Constitutional Rights Violations"
                            ].map((caseType, index) => (
                                <div key={index} className="practice-card">
                                    <p className="font-bold text-lg text-gray-900">{caseType}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section id="contact" className="section-accent py-20 relative z-10">
                    <div className="container px-4 mx-auto max-w-4xl text-center relative z-10">
                        <Phone className="h-16 w-16 text-teal-700 mx-auto mb-6" />
                        <h2 className="text-4xl font-bold mb-6 text-gray-900">
                            Seek Justice for Your Case
                        </h2>
                        <p className="text-xl text-gray-700 mb-8">
                            We look forward to reviewing your potential case in detail. Contact us today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                size="lg"
                                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg font-semibold"
                                asChild
                            >
                                <Link to="/contact">Contact Us Today</Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-6 text-lg font-semibold"
                                asChild
                            >
                                <a href="tel:423-926-9421">(423) 926-9421</a>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>
            {/* FOOTER */}
            <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
                <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default PoliceAbuse;
